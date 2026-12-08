// 图标：全部 currentColor 描边，尺寸随 size 参数。
import * as React from 'react'

type IconProps = { size?: number; active?: boolean; className?: string }

export function AriadneMark({ size = 18, active = false }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ display: 'block' }}>
      <path
        d="M12 3.2a8.8 8.8 0 1 1-8.6 10.6"
        stroke="currentColor"
        strokeWidth={active ? 1.9 : 1.7}
        strokeLinecap="round"
      />
      <path
        d="M12 7.1a4.9 4.9 0 1 1-4.75 6.1"
        stroke="currentColor"
        strokeWidth={active ? 1.9 : 1.7}
        strokeLinecap="round"
        opacity={0.72}
      />
      <circle cx="12" cy="12" r="1.55" fill="currentColor" />
    </svg>
  )
}

const S = (d: string, size = 16, extra?: React.SVGProps<SVGSVGElement>) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ display: 'block' }} {...extra}>
    <path d={d} stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const RefreshIcon = ({ size = 15 }: IconProps) => S('M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6', size)
export const FitIcon = ({ size = 15 }: IconProps) => S('M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4', size)
export const CloseIcon = ({ size = 15 }: IconProps) => S('M6 6l12 12M18 6L6 18', size)
export const EditIcon = ({ size = 14 }: IconProps) => S('M4 20h4l10-10a2.1 2.1 0 0 0-3-3L5 17v3zM14.5 6.5l3 3', size)
export const CopyIcon = ({ size = 14 }: IconProps) => S('M9 9h9v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9zM6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1', size)
export const SearchIcon = ({ size = 14 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ display: 'block' }}>
    <circle cx="11" cy="11" r="6.4" stroke="currentColor" strokeWidth={1.7} />
    <path d="M16 16l4 4" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" />
  </svg>
)
export const SparkIcon = ({ size = 14 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ display: 'block' }}>
    <path d="M12 3.5l1.7 4.6 4.6 1.7-4.6 1.7L12 16.1l-1.7-4.6L5.7 9.8l4.6-1.7L12 3.5z" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
    <path d="M18.4 15.2l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z" fill="currentColor" opacity={0.55} />
  </svg>
)
export const ArrowIcon = ({ size = 12 }: IconProps) => S('M9 6l6 6-6 6', size)
export const FolderIcon = ({ size = 14 }: IconProps) => S('M3.5 7.5a2 2 0 0 1 2-2h3l2 2h6a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-9z', size)
export const LayersIcon = ({ size = 14 }: IconProps) => S('M12 3.5l8 4.2-8 4.2-8-4.2 8-4.2zM4 12.4l8 4.2 8-4.2M4 16.6l8 4.2 8-4.2', size)
export const RouteIcon = ({ size = 14 }: IconProps) => S('M6 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8.5 16.5h4a3 3 0 0 0 3-3v-1', size)
export const FlowIcon = ({ size = 14 }: IconProps) => S('M4 6h6M4 12h9M4 18h5M14 6h6M17 18h3', size)
export const DataIcon = ({ size = 14 }: IconProps) => S('M12 3.5c3.6 0 6.5 1.2 6.5 2.6v11.8c0 1.4-2.9 2.6-6.5 2.6s-6.5-1.2-6.5-2.6V6.1c0-1.4 2.9-2.6 6.5-2.6zM5.5 6.1c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6M5.5 12c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6', size)
export const CodeIcon = ({ size = 14 }: IconProps) => S('M9 7l-5 5 5 5M15 7l5 5-5 5', size)
export const GridIcon = ({ size = 14 }: IconProps) => S('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', size)
export const OpenIcon = ({ size = 14 }: IconProps) => S('M14 4h6v6M20 4l-8.5 8.5M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4', size)

export const VIEW_ICONS: Record<string, (p: IconProps) => React.ReactElement> = {
  overview: GridIcon,
  interaction: RouteIcon,
  logic: LayersIcon,
  flow: FlowIcon,
  data: DataIcon,
}

export const KIND_COLORS: Record<string, string> = {
  route: 'var(--ari-k-route)',
  entry: 'var(--ari-k-entry)',
  component: 'var(--ari-k-component)',
  function: 'var(--ari-k-function)',
  handler: 'var(--ari-k-function)',
  event: 'var(--ari-k-function)',
  module: 'var(--ari-k-function)',
  hook: 'var(--ari-k-function)',
  service: 'var(--ari-k-function)',
  state: 'var(--ari-k-function)',
  util: 'var(--ari-k-function)',
  type: 'var(--ari-k-env)',
  test: 'var(--ari-k-env)',
  data: 'var(--ari-k-data)',
  api: 'var(--ari-k-data)',
  endpoint: 'var(--ari-k-data)',
  db: 'var(--ari-k-db)',
  env: 'var(--ari-k-env)',
  storage: 'var(--ari-k-env)',
  layer: 'var(--ari-k-env)',
  placeholder: 'var(--ari-k-env)',
  note: 'var(--ari-k-ai)',
}
