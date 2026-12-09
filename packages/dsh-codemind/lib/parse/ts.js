// TypeScript / JavaScript / JSX 静态解析。
// 只做“语法级”分析（不做类型检查、不建 Program），因此可以在几百毫秒级
// 处理上千个文件：导入/导出、声明符号、组件、JSX 子组件、事件处理函数、
// 路由声明、调用点、数据访问点。
import ts from 'typescript'

const SCRIPT_KIND = {
  ts: ts.ScriptKind.TS,
  tsx: ts.ScriptKind.TSX,
  js: ts.ScriptKind.JS,
  jsx: ts.ScriptKind.JSX,
}

const DATA_CALLS = new Set([
  'fetch',
  'axios',
  'got',
  'ky',
  'request',
  'useSWR',
  'useQuery',
  'useMutation',
  'useInfiniteQuery',
  'createQuery',
  'createMutation',
  'query',
  'mutate',
  'prisma',
  'supabase',
  'firestore',
  'collection',
  'findMany',
  'findFirst',
  'findUnique',
  'createMany',
  'updateMany',
  'deleteMany',
  'execute',
  'exec',
  'readFile',
  'writeFile',
  'readdir',
  'getItem',
  'setItem',
  'localStorage',
  'sessionStorage',
])

const EVENT_ATTR = /^on[A-Z]/

function lineOf(sf, node) {
  try {
    const pos = node.getStart(sf)
    const lc = sf.getLineAndCharacterOfPosition(pos)
    return lc.line + 1
  } catch {
    return 0
  }
}

function textOf(node, sf) {
  try {
    return node.getText(sf)
  } catch {
    return ''
  }
}

function isExported(node) {
  try {
    const mods = ts.getModifiers(node)
    return Array.isArray(mods) && mods.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
  } catch {
    return false
  }
}

/** 组件判定：首字母大写 + 体内出现 JSX 或返回 JSX。 */
function bodyHasJsx(node) {
  let found = false
  const visit = (n) => {
    if (found) return
    if (ts.isJsxElement(n) || ts.isJsxSelfClosingElement(n) || ts.isJsxFragment(n)) {
      found = true
      return
    }
    ts.forEachChild(n, visit)
  }
  ts.forEachChild(node, visit)
  return found
}

function collectJsxRefs(node, out) {
  const visit = (n) => {
    if (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) {
      const tag = n.tagName
      if (ts.isIdentifier(tag)) {
        const name = tag.text
        if (name && /^[A-Z]/.test(name)) out.push(name)
      } else if (ts.isPropertyAccessExpression(tag)) {
        out.push(textOf(tag, n.getSourceFile()))
      }
    }
    ts.forEachChild(n, visit)
  }
  if (node) visit(node)
}

function collectHandlers(node, sf, out) {
  const visit = (n) => {
    if (ts.isJsxAttribute(n) && n.name && EVENT_ATTR.test(n.name.getText(sf))) {
      const event = n.name.getText(sf)
      let handler = null
      if (n.initializer) {
        if (ts.isStringLiteral(n.initializer)) handler = n.initializer.text
        else if (ts.isJsxExpression(n.initializer) && n.initializer.expression) {
          const e = n.initializer.expression
          if (ts.isIdentifier(e)) handler = e.text
          else if (ts.isArrowFunction(e) || ts.isFunctionExpression(e)) handler = 'inline'
          else if (ts.isPropertyAccessExpression(e)) handler = e.getText(sf)
        }
      }
      out.push({ event, handler: handler || 'inline', line: lineOf(sf, n) })
    }
    ts.forEachChild(n, visit)
  }
  visit(node)
}

function collectHooks(node, sf, out) {
  const visit = (n) => {
    if (ts.isCallExpression(n)) {
      const callee = n.expression
      const name = ts.isIdentifier(callee) ? callee.text : ts.isPropertyAccessExpression(callee) ? callee.name.text : ''
      if (/^use[A-Z0-9]/.test(name) || name === 'use') {
        // useState/useEffect 之类也算 hook，但只为“概览”提供计数
        out.push(name)
      }
    }
    ts.forEachChild(n, visit)
  }
  visit(node)
}

function collectCalls(node, sf, out, limit) {
  const visit = (n) => {
    if (out.length >= limit) return
    if (ts.isCallExpression(n)) {
      const callee = n.expression
      let name = ''
      let receiver = ''
      if (ts.isIdentifier(callee)) name = callee.text
      else if (ts.isPropertyAccessExpression(callee)) {
        name = callee.name.text
        receiver = textOf(callee.expression, sf)
      }
      if (name) {
        out.push({
          name,
          receiver: receiver && receiver.length < 80 ? receiver : '',
          line: lineOf(sf, n),
          data: DATA_CALLS.has(name),
        })
      }
    }
    ts.forEachChild(n, visit)
  }
  // 顶层调用（不在函数体内）单独记为 module-level
  visit(node)
}

function importNames(clause) {
  const names = []
  if (!clause) return names
  if (clause.name) names.push({ name: clause.name.text, kind: 'default' })
  const nb = clause.namedBindings
  if (nb) {
    if (ts.isNamespaceImport(nb)) names.push({ name: nb.name.text, kind: 'namespace' })
    else if (ts.isNamedImports(nb)) {
      for (const el of nb.elements) {
        names.push({ name: el.name.text, alias: el.propertyName ? el.propertyName.text : undefined, kind: 'named' })
      }
    }
  }
  return names
}

/** 路由：React Router 的对象式 / JSX 式路由，支持嵌套与相对子路径。 */
function joinRoutePath(parent, child) {
  const c = String(child ?? '').trim()
  if (!c) return parent || '/'
  if (c.startsWith('/')) return c
  const p = String(parent || '/').replace(/\/+$/, '')
  return `${p}/${c.replace(/^\/+/, '')}`
}

function componentOfExpression(expr, sf) {
  if (!expr) return null
  if (ts.isJsxElement(expr)) {
    const t = expr.openingElement.tagName
    return ts.isIdentifier(t) ? t.text : textOf(t, sf)
  }
  if (ts.isJsxSelfClosingElement(expr)) {
    const t = expr.tagName
    return ts.isIdentifier(t) ? t.text : textOf(t, sf)
  }
  if (ts.isIdentifier(expr)) return expr.text
  if (ts.isCallExpression(expr) && ts.isIdentifier(expr.expression)) return expr.expression.text
  return null
}

function collectJsxRoutes(node, sf, rel, out, parentPath = '') {
  const visit = (n, parent) => {
    if (ts.isJsxElement(n) || ts.isJsxSelfClosingElement(n)) {
      const open = ts.isJsxElement(n) ? n.openingElement : n
      const tag = open.tagName
      const tagName = ts.isIdentifier(tag) ? tag.text : ''
      if (tagName === 'Route' || tagName === 'PrivateRoute' || tagName === 'ProtectedRoute') {
        let pathAttr = null
        let component = null
        for (const attr of open.attributes.properties) {
          if (!ts.isJsxAttribute(attr)) continue
          const name = attr.name.getText(sf)
          if (name === 'path' && attr.initializer && ts.isStringLiteral(attr.initializer)) pathAttr = attr.initializer.text
          if ((name === 'element' || name === 'component' || name === 'Component') && attr.initializer) {
            if (ts.isJsxExpression(attr.initializer)) component = componentOfExpression(attr.initializer.expression, sf) || component
            else if (ts.isStringLiteral(attr.initializer)) component = attr.initializer.text
          }
        }
        const full = pathAttr === null ? (parent || '/') : joinRoutePath(parent, pathAttr)
        out.push({ path: full, component, kind: 'react-router', line: lineOf(sf, n), file: rel })
        if (ts.isJsxElement(n)) for (const child of n.children) visit(child, full)
        return
      }
      if (ts.isJsxElement(n)) for (const child of n.children) visit(child, parent)
      return
    }
    ts.forEachChild(n, (child) => visit(child, parent))
  }
  visit(node, parentPath)
}

function collectObjectRoutes(node, sf, rel, out, parentPath = '') {
  const visit = (n, parent) => {
    if (ts.isObjectLiteralExpression(n)) {
      let path = null
      let component = null
      let children = null
      for (const prop of n.properties) {
        if (!ts.isPropertyAssignment(prop)) {
          if (ts.isShorthandPropertyAssignment(prop)) continue
          continue
        }
        const key = prop.name && prop.name.getText(sf)
        if (key === 'path' && ts.isStringLiteral(prop.initializer)) path = prop.initializer.text
        if (key === 'index' && prop.initializer.kind === ts.SyntaxKind.TrueKeyword) path = ''
        if ((key === 'element' || key === 'component' || key === 'Component') && prop.initializer) {
          component = componentOfExpression(prop.initializer, sf) || component
        }
        if (key === 'children' && ts.isArrayLiteralExpression(prop.initializer)) children = prop.initializer
      }
      if (path !== null) {
        const full = joinRoutePath(parent, path)
        out.push({ path: full, component, kind: 'object-route', line: lineOf(sf, n), file: rel })
        if (children) for (const element of children.elements) visit(element, full)
        return
      }
      if (children) for (const element of children.elements) visit(element, parent)
    }
    ts.forEachChild(n, (child) => visit(child, parent))
  }
  visit(node, parentPath)
}

/** Next 约定式路由：只有在确认为 Next 项目时才调用（由 scan.js 判断）。 */
export function nextRouteOf(rel) {
  // app/(group)/users/[id]/page.tsx → /users/:id ；app/api/x/route.ts → /api/x
  let m = /^(.+\/)?app\/(.*\/)?(page|route)\.(t|j)sx?$/.exec(rel)
  if (m) {
    const rest = (m[2] || '').replace(/\/$/, '')
    const segs = rest
      .split('/')
      .filter(Boolean)
      .filter((s) => !(s.startsWith('(') && s.endsWith(')')))
      .map((s) => (s.startsWith('[') && s.endsWith(']') ? ':' + s.slice(1, -1).replace(/^\.\.\./, '') : s))
    return { path: '/' + segs.join('/'), kind: m[3] === 'route' ? 'next-route' : 'next-app' }
  }
  m = /^(.+\/)?pages\/(.*)\.(t|j)sx?$/.exec(rel)
  if (m) {
    let rest = (m[2] || '').replace(/\/index$/, '')
    if (rest === 'index' || rest === '') rest = ''
    const segs = rest
      .split('/')
      .filter(Boolean)
      .filter((s) => !s.startsWith('_'))
      .map((s) => (s.startsWith('[') && s.endsWith(']') ? ':' + s.slice(1, -1).replace(/^\.\.\./, '') : s))
    return { path: '/' + segs.join('/'), kind: 'next-pages' }
  }
  return null
}

/**
 * 解析单个 TS/JS 文件。
 * @returns {object} 与其它语言解析器一致的 shape
 */
export function parseTsFile(rel, text, lang) {
  const scriptKind = SCRIPT_KIND[lang] || ts.ScriptKind.TS
  const sf = ts.createSourceFile(rel, text, ts.ScriptTarget.Latest, true, scriptKind)
  const out = {
    rel,
    lang: lang === 'py' ? 'ts' : lang,
    loc: text.split(/\r?\n/).length,
    imports: [],
    exports: [],
    symbols: [],
    components: [],
    routes: [],
    calls: [],
    handlers: [],
    data: [],
    jsxRefs: [],
    hooks: [],
  }

  const symbolTable = new Map()

  const addSymbol = (name, kind, line, extra = {}) => {
    if (!name || symbolTable.size > 400) return
    const key = kind + ':' + name
    if (symbolTable.has(key)) return
    const sym = { name, kind, line, ...extra }
    symbolTable.set(key, sym)
    out.symbols.push(sym)
  }

  const visit = (node) => {
    // ---- import / export from ----
    if (ts.isImportDeclaration(node) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
      const from = node.moduleSpecifier.text
      out.imports.push({ from, names: importNames(node.importClause), line: lineOf(sf, node), kind: 'static' })
    } else if (ts.isExportDeclaration(node) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
      out.imports.push({ from: node.moduleSpecifier.text, names: [], line: lineOf(sf, node), kind: 'reexport' })
    } else if (ts.isCallExpression(node)) {
      const callee = node.expression
      if (ts.isIdentifier(callee) && callee.text === 'require' && node.arguments.length > 0 && ts.isStringLiteral(node.arguments[0])) {
        out.imports.push({ from: node.arguments[0].text, names: [], line: lineOf(sf, node), kind: 'require' })
      }
      if (callee.kind === ts.SyntaxKind.ImportKeyword && node.arguments.length > 0 && ts.isStringLiteral(node.arguments[0])) {
        out.imports.push({ from: node.arguments[0].text, names: [], line: lineOf(sf, node), kind: 'dynamic' })
      }
      // process.env.X / import.meta.env.X
      const t = textOf(callee, sf)
      if (/^(process\.env|import\.meta\.env)(\.[A-Za-z0-9_]+)?$/.test(t)) {
        out.data.push({ kind: 'env', target: textOf(node, sf).slice(0, 80), line: lineOf(sf, node) })
      }
      if (DATA_CALLS.has(t) && /^(fetch|axios|got|ky|request)$/.test(t)) {
        out.data.push({ kind: 'http', target: t, line: lineOf(sf, node) })
      }
      if (/^(fetch|axios\.(get|post|put|patch|delete)|useQuery|useMutation|useSWR)$/.test(t)) {
        out.data.push({ kind: 'request', target: t, line: lineOf(sf, node) })
      }
      if (/\.(get|post|put|patch|delete)$/.test(t) && /axios|client|api|http/i.test(t)) {
        out.data.push({ kind: 'request', target: t.slice(0, 60), line: lineOf(sf, node) })
      }
      if (/^(localStorage|sessionStorage)\.(get|set|remove)Item$/.test(t)) {
        out.data.push({ kind: 'storage', target: t, line: lineOf(sf, node) })
      }
    }

    // ---- declarations ----
    if (ts.isFunctionDeclaration(node) && node.name) {
      const name = node.name.text
      const exported = isExported(node)
      const jsx = bodyHasJsx(node)
      const component = jsx && /^[A-Z]/.test(name)
      addSymbol(name, component ? 'component' : 'function', lineOf(sf, node), { exported, async: !!(node.modifiers && node.modifiers.some((m) => m.kind === ts.SyntaxKind.AsyncKeyword)) })
      if (exported) out.exports.push({ name, kind: component ? 'component' : 'function', line: lineOf(sf, node) })
      const calls = []
      collectCalls(node, sf, calls, 200)
      out.calls.push({ owner: name, line: lineOf(sf, node), calls })
      if (component) {
        const jsxRefs = []
        collectJsxRefs(node, jsxRefs)
        const handlers = []
        collectHandlers(node, sf, handlers)
        const hooks = []
        collectHooks(node, sf, hooks)
        out.components.push({ name, line: lineOf(sf, node), jsx: [...new Set(jsxRefs)], handlers, hooks: [...new Set(hooks)] })
        out.jsxRefs.push(...jsxRefs)
        out.handlers.push(...handlers.map((h) => ({ ...h, owner: name })))
      }
    } else if (ts.isClassDeclaration(node) && node.name) {
      const name = node.name.text
      const exported = isExported(node)
      addSymbol(name, 'class', lineOf(sf, node), { exported })
      if (exported) out.exports.push({ name, kind: 'class', line: lineOf(sf, node) })
      for (const member of node.members) {
        if ((ts.isMethodDeclaration(member) || ts.isPropertyDeclaration(member)) && member.name && ts.isIdentifier(member.name)) {
          addSymbol(member.name.text, ts.isMethodDeclaration(member) ? 'method' : 'property', lineOf(sf, member), { owner: name, exported: false })
        }
      }
    } else if (ts.isVariableStatement(node)) {
      const exported = isExported(node)
      for (const decl of node.declarationList.declarations) {
        if (!ts.isIdentifier(decl.name)) continue
        const name = decl.name.text
        let kind = 'const'
        const list = node.declarationList
        if (list.flags & ts.NodeFlags.Let) kind = 'let'
        if (list.flags & ts.NodeFlags.Const) kind = 'const'
        let component = false
        if (decl.initializer) {
          const init = decl.initializer
          if (ts.isArrowFunction(init) || ts.isFunctionExpression(init)) {
            component = bodyHasJsx(init) && /^[A-Z]/.test(name)
            if (component) {
              const jsxRefs = []
              collectJsxRefs(init, jsxRefs)
              const handlers = []
              collectHandlers(init, sf, handlers)
              const hooks = []
              collectHooks(init, sf, hooks)
              out.components.push({ name, line: lineOf(sf, decl), jsx: [...new Set(jsxRefs)], handlers, hooks: [...new Set(hooks)] })
              out.jsxRefs.push(...jsxRefs)
              out.handlers.push(...handlers.map((h) => ({ ...h, owner: name })))
            }
            const calls = []
            collectCalls(init, sf, calls, 200)
            out.calls.push({ owner: name, line: lineOf(sf, decl), calls })
          } else if (ts.isCallExpression(init)) {
            // const api = createApiClient() / const store = createStore()
            const callee = init.expression
            const calleeName = ts.isIdentifier(callee) ? callee.text : ts.isPropertyAccessExpression(callee) ? callee.name.text : ''
            if (/^use[A-Z]/.test(calleeName)) kind = 'hook'
            else if (/create|make|build/i.test(calleeName)) kind = 'factory'
            const calls = []
            collectCalls(init, sf, calls, 50)
            out.calls.push({ owner: name, line: lineOf(sf, decl), calls })
          }
        }
        addSymbol(name, component ? 'component' : kind, lineOf(sf, decl), { exported })
        if (exported) out.exports.push({ name, kind: component ? 'component' : kind, line: lineOf(sf, decl) })
      }
    } else if (ts.isInterfaceDeclaration(node)) {
      addSymbol(node.name.text, 'interface', lineOf(sf, node), { exported: isExported(node) })
      if (isExported(node)) out.exports.push({ name: node.name.text, kind: 'interface', line: lineOf(sf, node) })
    } else if (ts.isTypeAliasDeclaration(node)) {
      addSymbol(node.name.text, 'type', lineOf(sf, node), { exported: isExported(node) })
      if (isExported(node)) out.exports.push({ name: node.name.text, kind: 'type', line: lineOf(sf, node) })
    } else if (ts.isEnumDeclaration(node)) {
      addSymbol(node.name.text, 'enum', lineOf(sf, node), { exported: isExported(node) })
      if (isExported(node)) out.exports.push({ name: node.name.text, kind: 'enum', line: lineOf(sf, node) })
    }

    ts.forEachChild(node, visit)
  }

  visit(sf)

  // JSX 路由（<Route path> 允许嵌套，子路径按父路径拼接）
  if (/<Route[\s>]/.test(text)) {
    try {
      collectJsxRoutes(sf, sf, rel, out.routes)
    } catch {
      /* 路由解析失败不影响其它信息 */
    }
  }

  // 对象式路由（createBrowserRouter / routes 数组），同样支持 children 嵌套
  if (/\b(routes?|createBrowserRouter|createHashRouter|useRoutes|routesConfig|RouteObject)\b/.test(text)) {
    try {
      collectObjectRoutes(sf, sf, rel, out.routes)
    } catch {
      /* 忽略 */
    }
  }

  out.jsxRefs = [...new Set(out.jsxRefs)]
  return out
}

/** 供 graphs.js 使用：把相对导入解析成项目内 rel 路径。 */
export function resolveImport(fromRel, spec) {
  if (!spec || typeof spec !== 'string') return null
  if (!spec.startsWith('.') && !spec.startsWith('/')) return null
  const baseDir = fromRel.includes('/') ? fromRel.slice(0, fromRel.lastIndexOf('/')) : ''
  const parts = (baseDir ? baseDir.split('/') : []).concat(spec.split('/'))
  const out = []
  for (const p of parts) {
    if (!p || p === '.') continue
    if (p === '..') out.pop()
    else out.push(p)
  }
  return out.join('/')
}
