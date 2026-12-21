![codemind](docs/social-preview.png)

# dsh-codemind

**English** · [简体中文](#codemind)

[![npm version](https://img.shields.io/npm/v/dsh-codemind?logo=npm&label=npm)](https://www.npmjs.com/package/dsh-codemind)
[![npm downloads](https://img.shields.io/npm/d18m/dsh-codemind?logo=npm&logoColor=red&label=downloads)](https://www.npmjs.com/package/dsh-codemind)
[![GitHub stars](https://img.shields.io/github/stars/Sauomore/dsh-codemind?style=social)](https://github.com/Sauomore/dsh-codemind)
[![License](https://img.shields.io/github/license/Sauomore/dsh-codemind)](LICENSE)

> **Turn a vibe-coded black box into graphs you can actually walk through.**
> Five views of the same repository — interaction layer, code logic, flows, data flow — built from
> a static AST skeleton, annotated and rewritable by the agent you are already talking to.
>
> **0.0.1** — TypeScript / JavaScript / TSX / Python. No build step, no separate server, no upload:
> the analysis runs in the DeepSeek Harness process, the annotations live in your repository.

## What it does

You inherit a project you did not write — maybe an agent wrote most of it. Reading 35 files top to
bottom is slower than looking at five diagrams. codemind parses the repository and draws those
diagrams inside DeepSeek Harness: one page in the left sidebar, one tab next to the conversation,
one summary panel on the right, one section in Settings.

- **Static facts, not guesses** — TypeScript's own compiler API for `.ts/.tsx/.js/.jsx`, CPython's
  `ast` for `.py`. Routes, components, handlers, imports, calls, database and storage touches are
  extracted from the syntax tree, not from regexes.
- **Five views over one fact layer** — the same parsed model is projected five ways, so a node id
  means the same thing in every view.
- **The agent can edit the graph** — `codemind_read`, `codemind_edit`, `codemind_open` let the model in
  the conversation add notes, wire edges, and drive the UI to a specific node.
- **AI interpretation on demand** — one click asks the configured model to explain a view or a node.
  Node notes are suggestions until you press Save; view explanations are written to the overlay.
- **Everything stays local** — analysis runs in-process, the overlay is a JSON file in your repo,
  the cache is a gzipped fact layer under `~/.dsh/codemind`.
- **Survives rescans** — the fact layer is rebuilt from source on every scan; the overlay is applied
  on top by id, so AI edits and your own notes are never overwritten.

## The five views

| View | Answers | Nodes | Sample |
|---|---|---|---|
| **Overview** | What is this project made of? | entries, UI, logic, data layers + counts | 36 nodes / 25 edges |
| **Interaction layer** | What can a user do, and what runs? | routes → components → handlers → events | 45 / 39 |
| **Code logic** | How do modules depend on each other? | modules, exports, roles, imports | 35 / 37 |
| **Flow** | What happens in one operation, end to end? | route → handler → service → storage, one lane per chain | 36 / 28, 12 chains |
| **Data flow** | Where does data come from and who uses it? | endpoints, functions, DB, storage, env | 87 / 91 |

Measured on [`demo/fullstack-sample`](demo/fullstack-sample) (React + TS frontend, FastAPI backend,
35 files, 1,175 lines), full scan **289 ms**.

## Install

### From the desktop or web app

Search for `dsh-codemind` in the **Add plugin** wizard and click **Install**.

### With the `dsh` CLI

```sh
dsh plugin --profile desktop add dsh-codemind
```

Update later:

```sh
dsh plugin --profile desktop update dsh-codemind@latest
```

### From source

```sh
git clone https://github.com/Sauomore/dsh-codemind.git
cd dsh-codemind
npm install
npm run build            # bundles client/src into client/client.js
dsh plugin --profile desktop add /absolute/path/to/dsh-codemind/packages/dsh-codemind
```

After installing a client plugin for the first time, reload the window once (`Ctrl+R` or
View → Reload). The sidebar entry appears after that reload.

## Quick start

1. Install, then reload the window.
2. Open **codemind** in the left sidebar — the page opens on the view set as default (Overview).
3. Paste any absolute path into the project switcher in the top bar to analyze another repository.
4. Walk the graph: click a node for its file, symbols, dependencies and code snippet; the right
   panel keeps the project summary and the current selection in sync.
5. Ask the agent to explain or extend it — it has three tools for exactly that.

## Agent tools

| Tool | Operations |
|---|---|
| `codemind_read` | `status`, `overview`, `scan`, `graph <view>`, `node <id>`, `find <text>` |
| `codemind_edit` | `add_node`, `update_node`, `remove_node`, `add_edge`, `remove_edge`, `note`, `overview`, `default_view` |
| `codemind_open` | focus a view and a node, and bring the page forward |

Edits are written to `<project>/.dsh/codemind/overlay.json` and survive the next scan. A node id is
stable across views (`m:frontend/src/App.tsx`, `r:GET:/login`, `api:POST:/api/auth/login`, …).

## Where the data lives

| Path | Contents |
|---|---|
| `<project>/.dsh/codemind/overlay.json` | AI and manual node edits, edges, notes, view summaries — worth committing |
| `<project>/.dsh/codemind/README.md` | what that directory is |
| `~/.dsh/codemind/settings.json` | plugin settings |
| `~/.dsh/codemind/cache/<hash>/` | gzipped fact layer, safe to delete and rebuild |

## Settings

Default view · analysis depth and node/edge limits · include/exclude globs · Python interpreter ·
AI model (provider + model, or follow the Harness default) · layout direction and density ·
animation · interface language · overlay directory · clear cache / clear overlay.

## Requirements

- DeepSeek Harness 0.2.0 or newer
- Node.js 18+ (the Harness runtime is enough)
- Python 3.9+ **optional** — used for `.py` parsing; without it Python files fall back to a regex
  pass and the UI says so

## Documentation

| Document | Contents |
|---|---|
| [Verification log](docs/VERIFY.md) | what was measured, how, and the known limits |
| [Plugin detail](packages/dsh-codemind/docs/DETAIL.md) | internals: fact layer, overlay schema, HTTP channel |

## License

MIT

---

# codemind

[English](#dsh-codemind) · **简体中文**

[![npm 版本](https://img.shields.io/npm/v/dsh-codemind?logo=npm&label=npm)](https://www.npmjs.com/package/dsh-codemind)
[![npm 下载](https://img.shields.io/npm/d18m/dsh-codemind?logo=npm&logoColor=red&label=%E4%B8%8B%E8%BD%BD)](https://www.npmjs.com/package/dsh-codemind)
[![GitHub stars](https://img.shields.io/github/stars/Sauomore/dsh-codemind?style=social)](https://github.com/Sauomore/dsh-codemind)

> **把 vibe coding 出来的黑箱，拆成一张张能走进去的图。**
> 同一个仓库，五个视角：交互层、代码逻辑、流程、数据流。骨架来自静态 AST，
> 注解和改写来自你正在对话的那个 agent。
>
> **0.0.1** —— 支持 TypeScript / JavaScript / TSX / Python。不用构建、不用另起服务、
> 不上传任何东西：分析在 DeepSeek Harness 进程里跑，注解留在你的仓库里。

## 它做什么

你接手了一个自己没写过的项目 —— 很可能大部分是 AI 写的。从上往下读 35 个文件，比看五张图慢得多。
codemind 把仓库解析出来，把这几张图画在 DeepSeek Harness 里：左侧栏一个整页、对话旁边一个页签、
右侧栏一个速览、设置里一个分区。

- **静态事实，不是猜的** —— `.ts/.tsx/.js/.jsx` 用 TypeScript 自己的编译器 API，`.py` 用 CPython
  的 `ast`。路由、组件、处理函数、import、调用、数据库与存储访问都从语法树里取，不靠正则。
- **一套事实层，五个视角** —— 同一份解析结果按五种方式投影，所以同一个节点 id 在每个视图里指同一件事。
- **agent 能改图** —— 对话里的模型可以调用 `codemind_read` / `codemind_edit` / `codemind_open`：
  加注解、连线、把界面切到某个节点。
- **按需 AI 解读** —— 点一下就问当前配置的模型，让它解释一张图或一个节点。节点注解先是「建议」，
  你点保存才落盘；整张图的解读直接写进 overlay。
- **全在本机** —— 分析在进程内完成，overlay 是仓库里的一个 JSON 文件，缓存是 `~/.dsh/codemind` 下的
  事实层。
- **重新扫描不丢东西** —— 事实层每次都从源码重建；overlay 按 id 叠在上面，AI 的改动和你写的注解都不会被覆盖。

## 五个视图

| 视图 | 回答什么 | 节点构成 | 实测 |
|---|---|---|---|
| **总览** | 这个项目由什么组成？ | 入口 / 界面 / 逻辑 / 数据四层 + 规模统计 | 36 节点 / 25 边 |
| **交互层** | 用户能做什么，背后跑什么？ | 路由 → 组件 → 处理函数 → 事件 | 45 / 39 |
| **代码逻辑** | 模块之间怎么依赖？ | 模块、导出、角色、import | 35 / 37 |
| **流程** | 一次操作从头到尾发生了什么？ | 路由 → 处理函数 → 服务 → 存储，一条链一行 | 36 / 28，12 条链 |
| **数据流** | 数据从哪来、被谁用？ | 接口、函数、数据库、存储、环境变量 | 87 / 91 |

数据来自 [`demo/fullstack-sample`](demo/fullstack-sample)（React + TS 前端、FastAPI 后端，
35 个文件、1,175 行），整轮扫描 **289 ms**。

## 安装

### 在 DeepSeek Harness 桌面版 / 网页版中安装

在 **Add plugin** 向导里搜索 `dsh-codemind`，点击 **Install**。

### 使用 `dsh` CLI

```sh
dsh plugin --profile desktop add dsh-codemind
```

更新：

```sh
dsh plugin --profile desktop update dsh-codemind@latest
```

### 从源码安装（开发用）

```sh
git clone https://github.com/Sauomore/dsh-codemind.git
cd dsh-codemind
npm install
npm run build            # 把 client/src 打包成 client/client.js
dsh plugin --profile desktop add /绝对路径/dsh-codemind/packages/dsh-codemind
```

客户端插件第一次装好后需要**重载一次窗口**（`Ctrl+R` 或 视图 → 重新加载），左侧栏入口才会出现。

## 快速开始

1. 安装后重载窗口。
2. 打开左侧栏 **codemind**，默认停在设置里选的那个视图（默认是总览）。
3. 在顶栏把任意绝对路径粘进项目切换框，就能分析另一个仓库。
4. 点节点看文件、符号、依赖和代码片段；右栏始终跟着当前选中。
5. 想加注解或补关系，直接让对话里的 agent 调工具。

## agent 工具

| 工具 | 操作 |
|---|---|
| `codemind_read` | `status`、`overview`、`scan`、`graph <view>`、`node <id>`、`find <文本>` |
| `codemind_edit` | `add_node`、`update_node`、`remove_node`、`add_edge`、`remove_edge`、`note`、`overview`、`default_view` |
| `codemind_open` | 聚焦某个视图与节点，并把页面切过来 |

写入的是 `<项目>/.dsh/codemind/overlay.json`，重新扫描不会丢。节点 id 跨视图稳定
（`m:frontend/src/App.tsx`、`r:GET:/login`、`api:POST:/api/auth/login` …）。

## 数据放在哪

| 路径 | 内容 |
|---|---|
| `<项目>/.dsh/codemind/overlay.json` | AI 与人工的增删改、注解、视图说明 —— 建议一起提交 |
| `<项目>/.dsh/codemind/README.md` | 这个目录是什么 |
| `~/.dsh/codemind/settings.json` | 插件设置 |
| `~/.dsh/codemind/cache/<hash>/` | 压缩后的事实层，随时可删、删了会重建 |

## 设置项

默认视图 · 分析深度与节点/边上限 · include/exclude glob · Python 解释器 · AI 模型
（指定 provider + model，或跟随 Harness 默认）· 布局方向与密度 · 动画 · 界面语言 ·
overlay 目录 · 清空缓存 / 清空 overlay。

## 运行要求

- DeepSeek Harness 0.2.0 或更新
- Node.js 18+（Harness 自带运行时即可）
- Python 3.9+ **可选** —— 仅用于解析 `.py`；没有时 Python 文件退化为正则通道，界面里会标明

## 文档

| 文档 | 内容 |
|---|---|
| [验收记录](docs/VERIFY.md) | 实测了什么、怎么测的、已知边界 |
| [插件详情](packages/dsh-codemind/docs/DETAIL.md) | 内部实现：事实层、overlay 结构、HTTP 通道 |

## 许可

MIT


## 版本说明

| 版本 | 状态 | 说明 |
|---|---|---|
| 0.1.12 | 推荐 | 解读与重置也接入会话身份校验；重置只删除已授权项目内计算出的 overlay，不再接受客户端传入路径 |
| 0.1.11 | 可用 | 状态/图表/节点详情也按会话身份拦截（回应 #1055）：无权访问直接拒绝，不再漏出其他会话已打开项目的数据 |
| 0.1.10 | 可用 | 不再自动激活工作区之外的目录：消除「已授权 + 报错」并存；boot 只按本会话工作区对齐 |
| 0.1.9 | 可用 | 改用 DSH 0.3.0 官方连接鉴权 API（connection.authentication）；删除手写的 cookie 探测；会话访问按 principal 校验 |
| 0.1.8 | 可用 | 服务端按宿主确认的身份校验会话：owner 可访问存活会话，会话身份仅限自身/祖先；未知身份一律拒绝 |
| 0.1.7 | 可用 | CM授权页签：点开即按当前 DSH 会话工作目录授权并分析；顶栏显示授权目录与时间、可取消；修复切换对话不换工作区、启动卡在空状态 |
| 0.1.6 | 可用 | 按维护者要求改为「只认当前会话获准的工作区」：不再汇总其他会话目录；顶栏改为点击授权当前会话 |
| 0.1.5 | 可用 | 修复切换项目要点两次、设置开关失效、面板崩溃（#300/#310）、宿主鉴权与工作区围栏；显示名统一为 CodeMind |
| 0.1.3 | 请升级 | 接入宿主鉴权，但工作区识别过窄，会把正常目录误拒 |
| 0.0.3 | 可用 | 修复设置页完全不可用的问题 |
| 0.0.2 | **已损坏，请勿使用** | 设置页整体不可操作（`api.save` 缺失），属于误发版本 |
| 0.0.1 | 可用但缺 3D / 彩色连线 | 首个版本 |

0.0.2 的问题在本地开发时没有暴露，是因为它只在「宿主注入的同名 prop 覆盖插件注入」这一路径上出现；
现在 `tools/client-check.mjs` 会对注入面做契约断言（缺方法、缺命名空间、store 不可订阅都会直接失败），
`tools/hooks-check.mjs` 会拦住「return 之后还调 hook」这类会让面板崩溃的写法，
这类事故不会再静默发布。

## 收录声明

本项目授权 [DSH Plugin](https://dsh-plugin.org/) 收录本仓库，并在该站展示插件信息。

---

<sub>↑ [English](#dsh-codemind) · [回到顶部](#codemind)</sub>
