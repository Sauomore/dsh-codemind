![Ariadne](https://raw.githubusercontent.com/Sauomore/dsh-ariadne/main/docs/social-preview.png)

# dsh-ariadne

> **把 vibe coding 出来的黑箱，拆成一张张能走进去的图。**
> DeepSeek Harness 插件：静态 AST + AI，把仓库画成交互层 / 代码逻辑 / 流程 / 数据流四类图。

- 只解析事实：TypeScript 编译器 API + CPython `ast`，不猜
- 五个视图共用一套节点 id，点哪都能对上
- 对话里的 agent 可以直接改图（`ariadne_read` / `ariadne_edit` / `ariadne_open`）
- 一键 AI 解读，节点注解先给建议、保存才落盘
- 注解写在 `<项目>/.dsh/atlas/overlay.json`，重新扫描不丢

## 安装

```sh
dsh plugin --profile desktop add dsh-ariadne
```

或者在桌面版 / 网页版的 **Add plugin** 向导里搜索 `dsh-ariadne`。
装好后**重载一次窗口**，左侧栏才会出现 Ariadne。

## 四个入口

| 位置 | 形态 |
|---|---|
| 左侧栏 | 整页主面板（默认停在设置里选的视图） |
| 会话顶部 | 与 Chat / Trajectory 并排的页签 |
| 右侧栏 | 结构速览：项目摘要、选中节点、AI 解读、视图切换 |
| 设置 | 独立分区：默认视图、规模、glob、Python、模型、布局、语言、存储 |

## 支持范围

- 语言：TypeScript / JavaScript / TSX / Python
- 要求：DeepSeek Harness 0.2.0+，Node.js 18+；Python 3.9+ 可选（不装则 Python 文件退化成正则解析）

## 文档

仓库主页：<https://github.com/Sauomore/dsh-ariadne>
验收记录：[docs/VERIFY.md](https://github.com/Sauomore/dsh-ariadne/blob/main/docs/VERIFY.md)

## 许可

MIT
