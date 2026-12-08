import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getProject, startRun, updateProject } from '../api/projects'
import { useProjectRuns } from '../hooks/useProjects'
import { formatDate, relativeTime } from '../lib/format'
import { useState } from 'react'

export function ProjectPage() {
  const { projectId = '' } = useParams()
  const project = useQuery({ queryKey: ['projects', projectId], queryFn: () => getProject(projectId), enabled: Boolean(projectId) })
  const runs = useProjectRuns(projectId)
  const [renaming, setRenaming] = useState('')

  const handleRun = async () => {
    await startRun(projectId)
    await runs.refetch()
  }

  const handleRename = async () => {
    if (!renaming.trim()) return
    await updateProject(projectId, { name: renaming.trim() })
    setRenaming('')
    await project.refetch()
  }

  if (project.isLoading) return <div className="orbit-empty">加载项目…</div>
  if (project.error) return <p className="orbit-error">{(project.error as Error).message}</p>
  if (!project.data) return null

  return (
    <section className="orbit-page">
      <header className="orbit-page-head">
        <h1>{project.data.name}</h1>
        <div className="orbit-inline-form">
          <input value={renaming} placeholder="改个名字" onChange={(event) => setRenaming(event.target.value)} />
          <button type="button" onClick={handleRename}>重命名</button>
          <button type="button" onClick={handleRun}>运行一次</button>
        </div>
      </header>

      <dl className="orbit-detail">
        <dt>状态</dt><dd>{project.data.status}</dd>
        <dt>描述</dt><dd>{project.data.description || '—'}</dd>
        <dt>创建于</dt><dd>{formatDate(project.data.createdAt)}</dd>
        <dt>更新于</dt><dd>{relativeTime(project.data.updatedAt)}</dd>
      </dl>

      <h2>运行记录</h2>
      <ul className="orbit-runs">
        {(runs.data ?? []).map((run) => (
          <li key={run.id} data-status={run.status}>
            <span>{run.status}</span>
            <time>{formatDate(run.startedAt)}</time>
            {run.logUrl ? <a href={run.logUrl}>日志</a> : null}
          </li>
        ))}
      </ul>
    </section>
  )
}
