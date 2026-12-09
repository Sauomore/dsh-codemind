#!/usr/bin/env python3
"""codemind Python 静态解析器。

从 stdin 读入 JSON：{"files":[{"abs":"...","rel":"..."}]}
向 stdout 输出 JSON：[{ rel, imports, exports, symbols, routes, calls, data, classes, doc, loc }]

只依赖标准库 ast —— 不需要项目自己的虚拟环境，也不需要安装任何依赖。
"""
import ast
import io
import json
import os
import sys

REQUEST_CALLS = {
    "get", "post", "put", "patch", "delete", "request", "head", "options",
}
HTTP_MODULES = {"requests", "httpx", "aiohttp", "urllib", "urllib3", "http"}
DB_MODULES = {"sqlite3", "psycopg2", "psycopg", "pymysql", "mysql", "pymongo",
              "sqlalchemy", "databases", "asyncpg", "redis", "motor"}
DB_CALLS = {"execute", "executemany", "query", "filter", "all", "first", "one",
            "find", "find_one", "insert_one", "update_one", "delete_one",
            "get", "set", "hget", "hset", "commit", "fetchone", "fetchall"}
ROUTE_METHODS = {"get", "post", "put", "patch", "delete", "head", "options", "route", "api_route", "websocket"}


def safe_text(node):
    try:
        return ast.unparse(node)
    except Exception:
        return ""


def dotted(node):
    """把 a.b.c 还原成字符串。"""
    parts = []
    while isinstance(node, ast.Attribute):
        parts.append(node.attr)
        node = node.value
    if isinstance(node, ast.Name):
        parts.append(node.id)
    elif isinstance(node, ast.Call):
        inner = dotted(node.func)
        if inner:
            parts.append(inner)
    return ".".join(reversed(parts))


def doc_first_line(node):
    try:
        doc = ast.get_docstring(node, clean=True)
        if not doc:
            return ""
        return doc.strip().splitlines()[0][:160]
    except Exception:
        return ""


def collect_calls(node, out, limit=300):
    """收集函数体里的调用（不进入嵌套函数/类定义内部）。"""
    stack = [node]
    while stack:
        cur = stack.pop()
        for child in ast.iter_child_nodes(cur):
            if isinstance(child, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef, ast.Lambda)):
                continue
            if isinstance(child, ast.Call):
                name = ""
                receiver = ""
                f = child.func
                if isinstance(f, ast.Name):
                    name = f.id
                elif isinstance(f, ast.Attribute):
                    name = f.attr
                    receiver = dotted(f.value)
                if name and len(out) < limit:
                    out.append({"name": name, "receiver": receiver[:80], "line": child.lineno})
            stack.append(child)


def collect_data(node, imports_from, out, limit=200):
    """数据访问点：HTTP 客户端、数据库、环境变量。"""
    stack = [node]
    while stack:
        cur = stack.pop()
        for child in ast.iter_child_nodes(cur):
            if isinstance(child, ast.Call):
                fn = dotted(child.func)
                head = fn.split(".")[0] if fn else ""
                if head in HTTP_MODULES:
                    method = fn.split(".")[-1]
                    if method in REQUEST_CALLS:
                        url = ""
                        try:
                            if child.args:
                                url = safe_text(child.args[0])[:120]
                        except Exception:
                            url = ""
                        out.append({"kind": "http", "target": f"{fn}({url})", "line": child.lineno})
                elif head in DB_MODULES:
                    out.append({"kind": "db", "target": fn, "line": child.lineno})
                elif isinstance(child.func, ast.Attribute) and child.func.attr in DB_CALLS and head not in HTTP_MODULES:
                    recv = dotted(child.func.value)
                    if any(k in recv.lower() for k in ("db", "session", "conn", "cursor", "sql", "repo", "store", "redis", "collection")):
                        out.append({"kind": "db", "target": f"{recv}.{child.func.attr}", "line": child.lineno})
            if isinstance(child, ast.Attribute):
                fn = dotted(child)
                if fn.startswith("os.environ") or fn.startswith("os.getenv"):
                    out.append({"kind": "env", "target": fn, "line": child.lineno})
            stack.append(child)


def route_of_decorator(dec, rel):
    """识别 @app.get("/x") / @router.post(...) / @app.route("/x", methods=[...])。"""
    if not isinstance(dec, ast.Call):
        return None
    fn = dotted(dec.func)
    if not fn:
        return None
    parts = fn.split(".")
    method = parts[-1]
    if method not in ROUTE_METHODS:
        return None
    if len(parts) < 2 and method != "route":
        return None
    if not dec.args:
        return None
    first = dec.args[0]
    if not isinstance(first, ast.Constant) or not isinstance(first.value, str):
        return None
    path = first.value
    if not path.startswith("/") and path != "":
        return None
    kind = "fastapi" if method != "route" else "flask"
    http_methods = [method.upper()] if method not in ("route", "api_route") else ["GET"]
    for kw in dec.keywords:
        if kw.arg == "methods" and isinstance(kw.value, (ast.List, ast.Tuple)):
            http_methods = []
            for elt in kw.value.elts:
                if isinstance(elt, ast.Constant) and isinstance(elt.value, str):
                    http_methods.append(elt.value.upper())
    return {"path": path or "/", "kind": kind, "methods": http_methods, "line": dec.lineno, "file": rel, "router": parts[0]}


def parse_one(abs_path, rel):
    out = {
        "rel": rel,
        "lang": "py",
        "loc": 0,
        "imports": [],
        "exports": [],
        "symbols": [],
        "components": [],
        "routes": [],
        "calls": [],
        "handlers": [],
        "data": [],
        "jsxRefs": [],
        "hooks": [],
        "router_prefixes": [],
        "includes": [],
        "doc": "",
    }
    try:
        with io.open(abs_path, "r", encoding="utf-8", errors="replace") as fh:
            src = fh.read()
    except Exception as exc:
        out["error"] = str(exc)
        return out
    out["loc"] = src.count("\n") + 1
    try:
        tree = ast.parse(src, filename=abs_path)
    except SyntaxError as exc:
        out["error"] = f"SyntaxError: {exc}"
        return out
    except Exception as exc:
        out["error"] = str(exc)
        return out

    out["doc"] = doc_first_line(tree)

    # 路由挂载关系：router = APIRouter(prefix=...) / app.include_router(x.router, prefix=...)
    for node in ast.walk(tree):
        if isinstance(node, ast.Assign) and isinstance(node.value, ast.Call):
            fn = dotted(node.value.func)
            if fn.split(".")[-1] in ("APIRouter", "FastAPI", "Blueprint"):
                prefix = ""
                for kw in node.value.keywords:
                    if kw.arg == "prefix" and isinstance(kw.value, ast.Constant) and isinstance(kw.value.value, str):
                        prefix = kw.value.value
                for tgt in node.targets:
                    if isinstance(tgt, ast.Name):
                        out["router_prefixes"].append({"var": tgt.id, "prefix": prefix})
        if isinstance(node, ast.Call) and dotted(node.func).split(".")[-1] == "include_router":
            prefix = ""
            for kw in node.keywords:
                if kw.arg == "prefix" and isinstance(kw.value, ast.Constant) and isinstance(kw.value.value, str):
                    prefix = kw.value.value
            target = dotted(node.args[0]) if node.args else ""
            out["includes"].append({"target": target, "prefix": prefix})

    # 模块级 imports
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                out["imports"].append({
                    "from": alias.name,
                    "names": [{"name": alias.asname or alias.name, "kind": "module"}],
                    "line": node.lineno,
                    "kind": "import",
                })
        elif isinstance(node, ast.ImportFrom):
            mod = node.module or ""
            if node.level:
                mod = "." * node.level + mod
            names = [{"name": (a.asname or a.name), "alias": a.name if a.asname else None, "kind": "named"} for a in node.names]
            out["imports"].append({"from": mod, "names": names, "line": node.lineno, "kind": "from"})

    def visit_body(body, owner=None, class_name=None):
        for node in body:
            if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
                name = node.name
                kind = "method" if class_name else "function"
                exported = not name.startswith("_")
                line = node.lineno
                sym = {
                    "name": name,
                    "kind": kind,
                    "line": line,
                    "exported": exported,
                    "async": isinstance(node, ast.AsyncFunctionDef),
                }
                if class_name:
                    sym["owner"] = class_name
                out["symbols"].append(sym)
                if exported and not class_name:
                    out["exports"].append({"name": name, "kind": "function", "line": line})
                # 路由装饰器
                for dec in node.decorator_list:
                    r = route_of_decorator(dec, rel)
                    if r:
                        r["component"] = name
                        out["routes"].append(r)
                calls = []
                collect_calls(node, calls)
                collect_data(node, None, out["data"])
                out["calls"].append({"owner": name, "line": line, "calls": calls})
                if node.name == "main" and not class_name:
                    out["params"] = out.get("params", {})

            elif isinstance(node, ast.ClassDef):
                out["symbols"].append({
                    "name": node.name,
                    "kind": "class",
                    "line": node.lineno,
                    "exported": not node.name.startswith("_"),
                })
                if not node.name.startswith("_"):
                    out["exports"].append({"name": node.name, "kind": "class", "line": node.lineno})
                visit_body(node.body, owner=node.name, class_name=node.name)

            elif isinstance(node, (ast.Assign, ast.AnnAssign)):
                targets = node.targets if isinstance(node, ast.Assign) else [node.target]
                for tgt in targets:
                    if isinstance(tgt, ast.Name):
                        out["symbols"].append({
                            "name": tgt.id,
                            "kind": "const" if tgt.id.isupper() else "variable",
                            "line": node.lineno,
                            "exported": not tgt.id.startswith("_"),
                        })
                value = getattr(node, "value", None)
                if value is not None:
                    collect_data(value, None, out["data"])

            elif isinstance(node, ast.If):
                # `if __name__ == "__main__"` 视为入口
                test = node.test
                text = safe_text(test)
                if "__name__" in text and "__main__" in text:
                    out["entry"] = True
                visit_body(node.body, owner=owner, class_name=None)

    visit_body(tree.body, owner=None, class_name=None)

    # 模块级调用（配置、注册）
    module_calls = []
    for node in tree.body:
        if isinstance(node, (ast.Expr, ast.Assign, ast.AnnAssign)):
            collect_calls(node, module_calls, limit=80)
    if module_calls:
        out["calls"].append({"owner": "__module__", "line": 0, "calls": module_calls})

    out["data"] = out["data"][:400]
    return out


def main():
    raw = sys.stdin.read()
    try:
        payload = json.loads(raw) if raw.strip() else {"files": []}
    except Exception as exc:
        print(json.dumps({"error": f"bad input: {exc}"}))
        return
    files = payload.get("files") or []
    results = []
    for item in files:
        if isinstance(item, str):
            abs_path, rel = item, item
        else:
            abs_path = item.get("abs")
            rel = item.get("rel") or abs_path
        if not abs_path:
            continue
        try:
            results.append(parse_one(abs_path, rel))
        except Exception as exc:  # 单个文件失败不影响整体
            results.append({"rel": rel, "lang": "py", "error": str(exc)})
    sys.stdout.write(json.dumps({"files": results, "python": sys.version.split()[0]}))


if __name__ == "__main__":
    main()
