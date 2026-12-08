/// <reference types="react" />

// esbuild 以 text loader 读 CSS，运行时拿到的就是字符串
declare module '*.css' {
  const text: string
  export default text
}
