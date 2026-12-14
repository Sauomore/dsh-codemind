import fs from 'node:fs'

const file = 'packages/dsh-codemind/client/src/bridge.ts'
let t = fs.readFileSync(file, 'utf8')

// ---------- 1) 加路径归属判断 ----------
if (!t.includes('function underWorkspace(')) {
  t = t.replace(
    'function currentSessionId(): string | undefined {',
    `/** 判断 path 是否落在 workspace 之内（大小写与分隔符归一）。 */
function underWorkspace(workspace: string | null | undefined, path: string | null | undefined): boolean {
  if (!workspace || !path) return false
  const norm = (value: string) =>
    value
      .replace(/\\\\/g, '/')
      .replace(/\\/+$/, '')
      .toLowerCase()
  const w = norm(workspace)
  const p = norm(path)
  return p === w || p.startsWith(w + '/')
}

function currentSessionId(): string | undefined {`,
  )
}

// ---------- 2) boot：只按 workspaceRoot 对齐 ----------
t = t.replace(
  `        // 自动打开只认宿主给出的“本会话工作区”；没有就等用户点 CM授权
        const wanted = snapshot.active?.root || snapshot.workspaceRoot
        if (!snapshot.active && wanted) {
          await this.activate(wanted)
        } else if (snapshot.active) {
          this.loadView(this.viewFor(snapshot)).catch(() => {})
        }`,
  `        // 自动打开只按“本会话工作区”对齐：
        // 绝不拿 snapshot.active.root 去激活——那可能是别的会话用过的目录，
        // 宿主会拒绝，界面就会出现“已授权 + 报错”并存。
        const ws = snapshot.workspaceRoot
        const active = snapshot.active?.root ?? null
        if (ws && !underWorkspace(ws, active)) {
          await this.activate(ws)
        } else if (ws && active) {
          this.loadView(this.viewFor(snapshot)).catch(() => {})
        }`,
)

// ---------- 3) activate：越界本地拦下，不产生错误条 ----------
t = t.replace(
  `  async activate(root: string | null): Promise<boolean> {
    // 先清错误：切换动作本身就是一次重试，旧的失败信息不该继续挂着
    if (this.state.error) this.update({ error: null })`,
  `  async activate(root: string | null): Promise<boolean> {
    // 工作区之外的目录不发给宿主：既没有意义，又会把围栏拒绝显示成红色错误。
    if (root) {
      const ws = this.state.snapshot?.workspaceRoot
      if (!ws) {
        this.toast('还没有拿到当前会话的工作区，请稍后重试')
        return false
      }
      if (!underWorkspace(ws, root)) {
        this.toast(\`跳过 \${root}：不在当前会话工作区 \${ws} 内\`)
        return false
      }
    }
    // 先清错误：切换动作本身就是一次重试，旧的失败信息不该继续挂着
    if (this.state.error) this.update({ error: null })`,
)

fs.writeFileSync(file, t, 'utf8')
console.log('bridge: boot/activate 已加工作区归属校验')
