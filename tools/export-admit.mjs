import fs from 'node:fs'

const f = 'packages/dsh-codemind/lib/http.js'
let t = fs.readFileSync(f, 'utf8')
t = t.replace('async function admitRequest(ctx, request, peer) {', 'export async function admitRequest(ctx, request, peer) {')
fs.writeFileSync(f, t, 'utf8')
console.log('admitRequest 已导出，供冒烟测试')
