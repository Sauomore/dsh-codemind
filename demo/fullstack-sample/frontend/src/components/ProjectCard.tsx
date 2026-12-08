import { statusTone } from '../lib/format'
import type { Project } from '../types'

type ProjectCardProps = {
  project: Project
  onOpen: (project: Project) => void
  onRun: (project: Project) => void
  onDelete: (project: Project) => void
}

export function ProjectCard({ project, onOpen, onRun, onDelete }: ProjectCardProps) {
  return (
    <article className="orbit-card" data-tone={statusTone(project.status)}>
      <header className="orbit-card-head">
        <h3 onClick={() => onOpen(project)}>{project.name}</h3>
        <span className="orbit-badge">{project.status}</span>
      </header>
      <p className="orbit-card-desc">{project.description || '还没有描述'}</p>
      <footer className="orbit-card-actions">
        <button type="button" onClick={() => onOpen(project)}>打开</button>
        <button type="button" onClick={() => onRun(project)}>运行</button>
        <button type="button" className="danger" onClick={() => onDelete(project)}>删除</button>
      </footer>
    </article>
  )
}
