// LLM 集成：默认跟随 DSH 的默认模型；也可在设置里指定。
// 只用于“一键解读”这种辅助请求，不参与会话本身。
function pickChunkText(chunk) {
  if (!chunk || typeof chunk !== 'object') return ''
  const kind = chunk.kind || chunk.type
  if (kind === 'text-delta' || kind === 'text') {
    if (typeof chunk.text === 'string') return chunk.text
    if (typeof chunk.delta === 'string') return chunk.delta
  }
  if (kind === 'reasoning-delta' || kind === 'reasoning') return ''
  return ''
}

/**
 * 诊断用：原样跑一次流，回报每个分片的类型与正文长度。
 * 排查“解读返回空”这类问题时，不需要靠猜 provider 吐了什么。
 */
export async function probeStream(ctx, settings, prompt = '用一句话说明什么是依赖注入。', override = {}) {
  const model = override.provider && override.model
    ? { provider: override.provider, model: override.model, source: 'probe', reasoningEffort: override.reasoningEffort }
    : await resolveModel(ctx, settings)
  if (!model) return { ok: false, error: '没有可用模型' }
  const llm = ctx.get?.('llm') || ctx.llm
  if (!llm?.stream) return { ok: false, error: '没有 llm 服务' }
  const counts = {}
  const samples = []
  let text = ''
  let reasoning = ''
  let failure = null
  const startedAt = Date.now()
  try {
    for await (const chunk of llm.stream({
      provider: model.provider,
      model: model.model,
      ...(model.reasoningEffort ? { reasoningEffort: model.reasoningEffort } : {}),
      messages: [{ role: 'user', content: [{ type: 'text', text: prompt }] }],
    })) {
      const kind = String(chunk?.type || chunk?.kind || 'unknown')
      counts[kind] = (counts[kind] || 0) + 1
      if (samples.length < 6) samples.push({ kind, keys: Object.keys(chunk || {}).slice(0, 8) })
      if (kind === 'text-delta' && typeof chunk.text === 'string') text += chunk.text
      if (kind === 'reasoning-delta' && typeof chunk.text === 'string') reasoning += chunk.text
      if (kind === 'finish') {
        failure = chunk.failure || null
        break
      }
    }
  } catch (error) {
    return { ok: false, model, error: String(error?.message ?? error), counts, samples }
  }
  return {
    ok: true,
    model,
    ms: Date.now() - startedAt,
    counts,
    samples,
    textChars: text.length,
    reasoningChars: reasoning.length,
    textHead: text.slice(0, 160),
    failure,
  }
}

function modelInfo(m) {
  if (typeof m === 'string') return { id: m, name: m }
  const id = m?.id || m?.model || m?.modelId || m?.name
  return id ? { id, name: m?.name || m?.displayName || id } : null
}

/** 列出可用 provider 与其模型（模型目录来自 llm.listModels，是异步的）。 */
export async function listProviders(ctx) {
  try {
    const llm = ctx.get?.('llm') || ctx.llm
    if (!llm?.listProviders) return []
    const providers = await llm.listProviders()
    const rows = []
    for (const p of providers || []) {
      const id = p?.id || p?.provider || p?.name
      if (!id) continue
      let models = []
      try {
        const list = typeof llm.listModels === 'function' ? await llm.listModels(id) : []
        models = (list || []).map(modelInfo).filter(Boolean)
      } catch {
        models = []
      }
      rows.push({ id, name: p?.displayName || p?.name || id, models })
    }
    return rows
  } catch {
    return []
  }
}

/** 解析出这次请求该用哪个 provider/model。 */
export async function resolveModel(ctx, settings) {
  const preferred = settings?.ai || {}
  if (preferred.provider && preferred.model) {
    return { provider: preferred.provider, model: preferred.model, source: 'settings' }
  }
  // 1) DSH 自己的默认模型（agent-default-model 服务的正式 API 是 currentSelection）
  try {
    const svc = ctx.get?.('agentDefaultModel')
    const selection = svc?.currentSelection?.() || svc?.get?.() || svc?.snapshot?.() || null
    const provider = selection?.provider || selection?.providerId || selection?.route?.provider
    const model = selection?.model || selection?.modelId || selection?.route?.model
    if (provider && model) {
      return { provider, model, source: 'default', reasoningEffort: selection?.reasoningEffort }
    }
  } catch {
    /* 没有该服务 */
  }
  // 2) 退到第一个真的报了模型的 provider
  const providers = await listProviders(ctx)
  for (const p of providers) {
    if (p.models.length > 0) return { provider: p.id, model: p.models[0].id, source: 'first' }
  }
  return null
}

/** 已知对“纯文本补全”不可用的 provider：调用会成功但返回空流。 */
const KNOWN_EMPTY = new Set()

/**
 * 依次尝试候选模型，直到有一个真的吐出正文。
 * 有些 provider（比如只支持工具调用的 plan 通道）会返回 success 但内容为空，
 * 这种情况下必须换下一个，而不是把空字符串当成解读结果返回。
 */
export async function interpretWithFallback(ctx, settings, request, runners) {
  const primary = await resolveModel(ctx, settings)
  const candidates = []
  if (primary) candidates.push(primary)
  for (const provider of await listProviders(ctx)) {
    if (provider.models.length === 0) continue
    if (primary && provider.id === primary.provider) {
      // 同一个 provider 换一个模型也值得试
      for (const model of provider.models) {
        if (model.id !== primary.model) candidates.push({ provider: provider.id, model: model.id, source: 'fallback' })
      }
      continue
    }
    for (const model of provider.models) candidates.push({ provider: provider.id, model: model.id, source: 'fallback' })
  }
  let lastError = null
  for (const candidate of candidates) {
    if (KNOWN_EMPTY.has(`${candidate.provider}/${candidate.model}`)) continue
    try {
      const result = await runners(candidate)
      if (result?.text && result.text.trim()) return { ...result, model: candidate }
    } catch (error) {
      lastError = error
      const code = error?.code
      if (code === 'EMPTY_COMPLETION') KNOWN_EMPTY.add(`${candidate.provider}/${candidate.model}`)
      // 认证/限流类错误：换下一个候选
      if (code === 'EMPTY_COMPLETION' || code === 'NO_MODEL' || code === 'NO_LLM') continue
      // 其它错误（网络、限流）也继续尝试，但记下来
      continue
    }
  }
  if (lastError) throw lastError
  const error = new Error('所有可用模型都没有返回正文，请在设置里换一个模型')
  error.code = 'NO_USABLE_MODEL'
  throw error
}

const SYSTEM_PROMPT = `你是一个代码阅读向导。用户拿到一个自己没写过的项目（可能是 AI 生成的），需要快速理解它怎么运转。
你要用简体中文、面向“能看懂代码但没时间读”的工程师，写出可以直接贴在页面上的解读。
规则：
- 先给一句定位（这个模块/这张图在系统里负责什么）。
- 再给 3~6 条结构要点，每条一行，说清“谁、做什么、和谁相连”。
- 最后给“建议阅读顺序”（2~4 步）。
- 只根据给出的结构信息推断，不要编造文件、函数、接口名；不确定就说不确定。
- 不要客套话，不要重复标题，不要用 Markdown 表格。`

function graphDigest(graph, limit = 120) {
  const nodes = (graph?.nodes || []).slice(0, limit)
  const byKind = nodes.reduce((acc, n) => {
    acc[n.kind] = (acc[n.kind] || 0) + 1
    return acc
  }, {})
  const lines = nodes.map((n) => `- ${n.kind}: ${n.label}${n.file ? ` (${n.file}${n.line ? ':' + n.line : ''})` : ''}`)
  const edgeSample = (graph?.edges || []).slice(0, limit).map((e) => `${e.source} -> ${e.target}${e.label ? ' [' + e.label + ']' : ''}`)
  return [
    `视图：${graph?.title || graph?.view || ''}`,
    `规模：${nodes.length} 个节点 / ${(graph?.edges || []).length} 条边`,
    `节点类型分布：${Object.entries(byKind).map(([k, v]) => `${k}=${v}`).join('，')}`,
    graph?.metrics ? `指标：${JSON.stringify(graph.metrics)}` : '',
    '节点：',
    ...lines,
    '连线（前 80 条）：',
    ...edgeSample,
  ].filter(Boolean).join('\n')
}

function nodeDigest(detail) {
  return [
    `节点：${detail.name}（${detail.kind}）`,
    detail.file ? `文件：${detail.file}:${detail.line}` : '',
    detail.stats ? `规模：${JSON.stringify(detail.stats)}` : '',
    detail.symbols?.length ? `符号：${detail.symbols.map((s) => s.name).slice(0, 30).join('、')}` : '',
    detail.imports?.length ? `依赖：${detail.imports.slice(0, 20).join('、')}` : '',
    detail.importers?.length ? `被引用：${detail.importers.slice(0, 20).join('、')}` : '',
    detail.snippet ? `代码片段：\n${String(detail.snippet).slice(0, 4000)}` : '',
  ].filter(Boolean).join('\n')
}

/**
 * 生成一段解读。
 * 会自动跳过“返回成功但正文为空”的 provider（例如只支持工具调用的 plan 通道）。
 * @returns {Promise<{text:string, model:{provider:string,model:string,source:string}}>}
 */
export async function interpret(ctx, settings, request) {
  const llm = ctx.get?.('llm') || ctx.llm
  if (!llm?.stream) {
    const error = new Error('当前 Harness 没有提供 llm 服务')
    error.code = 'NO_LLM'
    throw error
  }
  const target = request.kind === 'node' ? nodeDigest(request.detail || {}) : graphDigest(request.graph || {})
  const ask = request.kind === 'node'
    ? `请解读这个代码节点，说明它在系统里的位置、职责，以及建议的阅读顺序。`
    : `请解读这张图，说明它呈现的系统运转方式、关键路径，以及从哪里开始读。`

  return interpretWithFallback(ctx, settings, request, (candidate) => runOnce(ctx, llm, candidate, ask, target))
}

async function runOnce(ctx, llm, model, ask, target) {
  let text = ''
  let reasoning = ''
  let chunks = 0
  const stream = llm.stream({
    provider: model.provider,
    model: model.model,
    ...(model.reasoningEffort ? { reasoningEffort: model.reasoningEffort } : {}),
    messages: [
      { role: 'system', content: [{ type: 'text', text: SYSTEM_PROMPT }] },
      { role: 'user', content: [{ type: 'text', text: `${ask}\n\n---\n${target}` }] },
    ],
  })
  for await (const chunk of stream) {
    chunks++
    const kind = chunk?.type || chunk?.kind
    if (kind === 'finish') {
      if (chunk.failure) {
        const error = new Error(`模型调用失败：${chunk.failure.code || chunk.failure.message || 'UNKNOWN'}`)
        error.code = chunk.failure.code
        throw error
      }
      break
    }
    // 有的模型会先吐一大段 reasoning；那部分不能当正文，但要在“只有 reasoning 没有正文”时能说清楚
    if (kind === 'reasoning-delta') {
      reasoning += typeof chunk.text === 'string' ? chunk.text : ''
      continue
    }
    text += pickChunkText(chunk)
  }
  const trimmed = text.trim()
  if (!trimmed) {
    // 空结果绝不能当成“解读成功”返回：上层会拿它去覆盖已保存的注解。
    const error = new Error(
      reasoning.trim()
        ? '模型只返回了推理过程、没有给出正文（可能是这个 provider 的 reasoning 模式不支持纯文本输出）'
        : `模型没有返回内容（收到 ${chunks} 个分片）`,
    )
    error.code = 'EMPTY_COMPLETION'
    error.chunks = chunks
    throw error
  }
  return { text: trimmed, model, chunks, reasoningChars: reasoning.length }
}
