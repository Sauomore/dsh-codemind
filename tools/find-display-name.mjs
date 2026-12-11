// 鎵惧嚭鐢ㄦ埛鍙鐨勬樉绀哄悕锛坙abel/title/椤舵爮鏂囧瓧锛夛紝鎶婂畠浠粠 codemind 鏀逛负 CodeMind銆?// 鎶€鏈爣璇嗭紙鍖呭悕銆乮d銆乺pc 璺緞銆乧ss 鍓嶇紑锛変繚鎸佸皬鍐欎笉鍔ㄣ€?import fs from 'node:fs'

const files = ['packages/dsh-codemind/client/src/index.tsx', 'packages/dsh-codemind/client/src/shell.tsx', 'packages/dsh-codemind/client/src/settings.tsx']
for (const file of files) {
  const lines = fs.readFileSync(file, 'utf8').split('\n')
  lines.forEach((line, i) => {
    const visible =
      /label:\s*'codemind'/.test(line) ||
      /cm-title/.test(line) ||
      /title:\s*'codemind'/.test(line) ||
      /codemind\s*娓叉煋澶辫触/.test(line) ||
      />\s*codemind\s*</.test(line)
    if (visible) console.log(`${file}:${i + 1}  ${line.trim().slice(0, 120)}`)
  })
}

