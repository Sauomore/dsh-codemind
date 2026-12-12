import fs from 'node:fs'

const B = 'packages/dsh-codemind/client/src/bridge.ts'
let t = fs.readFileSync(B, 'utf8')

// 快照签名要包含 workspaceRoot，否则切换对话后 applySnapshot 会按“没变”丢掉
if (!t.includes('snapshot.workspaceRoot')) {
  t = t.replace(
    '      snapshot.active?.root ?? null,',
    '      snapshot.active?.root ?? null,\n      snapshot.workspaceRoot ?? null,',
  )
  console.log('bridge: 签名已含 workspaceRoot')
}

// refreshWorkspace 走普通去重即可（签名已包含 workspaceRoot）
t = t.replace(
  '      const snapshot = await rpc<Snapshot>(\'hello\')\n      this.applySnapshot(snapshot, { force: true })\n    } catch {\n      /* 宿主不可用时保持原状 */',
  "      const snapshot = await rpc<Snapshot>('hello')\n      this.applySnapshot(snapshot)\n    } catch {\n      /* 宿主不可用时保持原状 */",
)

fs.writeFileSync(B, t, 'utf8')
console.log('bridge: refreshWorkspace 改为按签名去重')
