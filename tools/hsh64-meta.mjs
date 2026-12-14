import fs from 'node:fs'

const pkg = JSON.parse(fs.readFileSync('C:/Users/Admin/.dsh/profiles/desktop/node_modules/dsh-hsh64/package.json', 'utf8'))
console.log('name:', pkg.name, '| version:', pkg.version)
console.log('repository:', JSON.stringify(pkg.repository))
console.log('homepage:', pkg.homepage)
console.log('author:', JSON.stringify(pkg.author))
console.log('dependencies:', JSON.stringify(pkg.dependencies || {}))
console.log('peerDependencies:', JSON.stringify(pkg.peerDependencies || {}))
