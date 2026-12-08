// LLM 集成：默认跟随 DSH 的默认模型；也可在设置里指定。
// 只用于“一键解读”这种辅助请求，不参与会话本身。
function pickChunkText(chunk) {
  if (!chunk || typeof chunk !== 'object') return ''
  if (chunk.kind === 'text-delta' || chunk.type === 'text-delta') {
    if (typeof chunk.text === 'string') return chunk.text
    if (typeof chunk.delta === 'string') return chunk.delta
  }
  if (chunk.kind === 'text' && typeof chunk.text === 'string') return chunk.text
  return ''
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
 * @returns {Promise<{text:string, model:{provider:string,model:string,source:string}}>}
 */
export async function interpret(ctx, settings, request) {
  const model = await resolveModel(ctx, settings)
  if (!model) {
    const error = new Error('没有可用的模型：请先在设置里指定 provider/model，或确认 DSH 已配置默认模型')
    error.code = 'NO_MODEL'
    throw error
  }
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

  let text = ''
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
    if (chunk?.kind === 'finish') {
      if (chunk.failure) {
        const error = new Error(`模型调用失败：${chunk.failure.code || 'UNKNOWN'}`)
        error.code = chunk.failure.code
        throw error
      }
      break
    }
    text += pickChunkText(chunk)
  }
  return { text: text.trim(), model }
}
