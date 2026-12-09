# 验收记录

安装形态：`D:\codemind\packages\dsh-codemind` 以 link 方式装进当前桌面 profile（`include:codemind`），宿主侧插件与客户端 bundle 都已实际加载。

## 1. 宿主侧（不需要浏览器）

用 `tools/smoke.mjs` 直接打 `/codemind/rpc`，对 `demo/fullstack-sample` 跑完整链路：

```
activate → fullstack-sample
scan     → 35 文件（TS 21 / PY 14），289 ms
overview    36 节点 / 25 边   metrics: files 35, loc 1175, routes 18, requests 14
interaction 45 节点 / 39 边   metrics: routes 6, components 11, events 21
logic       35 节点 / 37 边   metrics: edges 37, truncated false
flow        36 节点 / 28 边   metrics: chains 12, steps 36
data        87 节点 / 91 边   metrics: dataSources 42, users 41
node detail 可取到 file:line、符号表、代码片段
engine      ts=typescript-syntax  py=ast(3.12.14)  total 35 files
```

## 2. 客户端（桌面窗口里）

客户端会把自己的注册结果回报给宿主，`GET /codemind/health` 里可直接读到：

```
clientReport.steps = [locale, styles, bridge, sidebar-entry, main-panel,
                      settings-section, conversation-view, right-tab, focus-navigation]
clientReport.errors = []
```

即五个扩展点全部注册成功：左侧栏入口、主面板、设置分区、会话顶部视图标签、右栏标签（含引导页卡片）。

## 3. AI 解读（真实模型，非桩）

```
POST /codemind/rpc {cmd:"interpret", nodeId:"m:frontend/src/api/client.ts"}
  → 5297 ms，model = deepseek-account / deepseek-flash（跟随 agentDefaultModel.currentSelection）
  → 返回内容正确指出 axios 单例、拦截器、401 处理与反向依赖

POST /codemind/rpc {cmd:"interpret", view:"flow"}
  → 6830 ms，写入 .dsh/codemind/overlay.json 的 views.flow.summary
  → 再次 GET view=flow 时 graph.viewSummary 有值（落盘生效）
```

节点级解读默认 `save:false`，只作为建议填进抽屉，用户点保存才写 `overlay.notes[id]`；视图级解读是「图说明」，直接落盘。

## 4. agent 工具（对话里直接改图）

```
codemind_read  status            → 项目、阶段、规模、技术栈、产物路径
codemind_read  graph logic       → 35/37 节点与连线
codemind_edit  add_node/update_node → 写入 overlay.json，重新扫描不丢
codemind_open  view=logic id=…   → 页面自动切到该视图并选中节点
```

产物 `.dsh/codemind/overlay.json` 是纯 JSON、可提交；事实层缓存可清空重建。

## 5. 性能与交互回归

修掉的问题（都有明确根因）：

| 现象 | 根因 | 处理 |
|---|---|---|
| 点标签后标签自己来回跳、越点越卡 | `setView → rpc('focus') → 宿主广播 focus → onFocus → setView` 死循环 | 去掉回写；`onFocus` 按 nonce 去重；`loadView` 同 (视图,版本) 在途去重 |
| 拖动节点卡顿 | 每帧给全部节点重建 `data` 对象，memo 全部失效 | 无视觉变化时返回原对象，只重渲染被拖节点 |
| 搜索每个字符都重排 + fitView | 布局 effect 依赖里混进了高亮 | 布局只依赖「图内容 + 布局参数」 |
| 扫描进度帧导致整树重渲染 | 每 240 ms 发一帧状态 | 快照按签名去重 |
| 大图一次性挂满 DOM | — | `onlyRenderVisibleElements` + 组件 memo |
| 流程页连线绕 | 所有链挤进一张 dagre | 改车道布局（一条链一行） |
| 连线分不清 | 单一颜色贝塞尔 | 正交折线 + 按关系类型上色 + 选中压暗无关 |

`/codemind/health` 里保留了 `commands` 计数与 `clientError`（含 `perf:layout` 布局耗时），后续排查同类问题不需要靠猜。

## 6. 已知边界

- 只支持 TS / JS / TSX / PY；其它语言留给后续。
- Vue/Svelte/Angular 的组件与模板结构不解析（只当普通模块）。
- 文件变更增量分析（watch）尚未实现，设置里标注为「未支持」并回落到手动/打开时分析。
- 插件被禁用再启用、或宿主升级后，页面需要刷新一次才会重新挂上客户端入口（DSH 的客户端模块装配机制决定）。
