// codemind — 共享常量与默认值。
// 这里的值是“机器无关”的默认口径；用户设置存在 ~/.dsh/codemind/settings.json。

export const NS = 'codemind'

/** 插件的 panel id：同时是左侧栏条目 id、main 槽的 key、右栏标签 id。 */
export const PANEL_ID = 'codemind'

/** 会话视图标签 id（Chat/Trajectory 同一排）。 */
export const VIEW_TAB_ID = 'codemind'

/** 五个视图的顺序即标签顺序。 */
export const VIEW_IDS = ['overview', 'interaction', 'logic', 'flow', 'data']

export const VIEW_FALLBACK_TITLES = {
  overview: '总览',
  interaction: '交互层',
  logic: '代码逻辑',
  flow: '流程',
  data: '数据流',
}

/** 参与静态分析的文件扩展名。 */
export const CODE_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.py']

export const EXT_LANG = {
  '.ts': 'ts',
  '.tsx': 'tsx',
  '.js': 'js',
  '.jsx': 'jsx',
  '.mjs': 'js',
  '.cjs': 'js',
  '.py': 'py',
}

/** 永远跳过的目录（按名字，任意层级）。 */
export const IGNORED_DIRECTORIES = new Set([
  'node_modules',
  '.git',
  '.hg',
  '.svn',
  '.dsh',
  '.next',
  '.nuxt',
  '.output',
  '.turbo',
  '.cache',
  '.parcel-cache',
  '.svelte-kit',
  '.vercel',
  '.netlify',
  '.idea',
  '.vscode',
  '.vs',
  '.venv',
  'venv',
  'env',
  '__pycache__',
  'site-packages',
  'dist',
  'build',
  'out',
  'output',
  'coverage',
  'vendor',
  'bower_components',
  'target',
  'bin',
  'obj',
  'Pods',
  '.gradle',
  '.mvn',
  'tmp',
  'temp',
  '.tmp',
])

/** 测试/生成物文件名片段：规模紧张时优先丢弃。 */
export const LOW_PRIORITY_MARKERS = [
  '.test.',
  '.spec.',
  '.stories.',
  '.d.ts',
  '__tests__',
  '/tests/',
  '/test/',
  '/mocks/',
  '/fixtures/',
  '__mocks__',
]

export const DEFAULT_SETTINGS = {
  version: 1,
  /** 默认页面：五个视图之一。 */
  defaultView: 'overview',
  analysis: {
    /** 单次分析最多解析的文件数（0 = 不限制）。 */
    maxFiles: 4000,
    /** 单文件超过该字节数跳过（压缩/生成物）。 */
    maxFileBytes: 512 * 1024,
    /** 额外包含的 glob；空 = 全部代码文件。 */
    include: [],
    /** 额外排除的 glob。 */
    exclude: [],
    /** 是否解析 Python。 */
    python: true,
  },
  /** onOpen = 打开页面即分析；manual = 手动；watch = 文件变更增量（预留）。 */
  autoAnalyze: 'onOpen',
  ai: {
    enabled: true,
    /** null = 跟随 DSH 的默认模型。 */
    provider: null,
    model: null,
    /** 一键解读的粒度：module = 模块级；view = 视图级。 */
    scope: 'view',
  },
  layout: {
    /** React Flow 布局方向：RIGHT / DOWN。 */
    direction: 'RIGHT',
    density: 'comfortable',
    animate: true,
    /** 连线是否按关系类型上色；关掉就统一成中性灰，靠位置区分。 */
    colorfulEdges: true,
    /** 连线粗细（1 = 细，2 = 粗）。 */
    edgeWidth: 1.35,
    /** 2d = 平面；3d = 等轴测立体；split = 左右并排各一半 */
    mode: '2d',
  },
  /** auto = 跟随宿主语言。 */
  locale: 'auto',
  /** 项目内产物目录（相对项目根）。 */
  atlasDir: '.dsh/codemind',
  /** 最近打开的项目根，仅用于“忘了激活”时的兜底。 */
  lastProject: null,
}

export const MAX_PAYLOAD_NODES = 2500
export const MAX_PAYLOAD_EDGES = 6000
