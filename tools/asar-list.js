const fs = require('node:fs')
const path = require('node:path')

const base = process.env.DSH_INSTALL_DIR
const dir = path.join(base, 'node_modules', '@deepseek-ai')
const names = fs.readdirSync(dir)
console.log('anchor:', base)
for (const d of names) if (/sess|access|connect|host|api|auth/i.test(d)) console.log('-', d)
