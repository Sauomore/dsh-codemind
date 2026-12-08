import { ProjectCard } from './ProjectCard'
import { useProjectStore } from '../store/projects'
import { useNavigate } from 'react-router-dom'
import { startRun } from '../api/projects'
import type { Project } from '../types'

export function ProjectList() {
  const navigate = useNavigate()
  const projects = useProjectStore((state) => state.projects)
  const remove = useProjectStore((state) => state.remove)
  const loading = useProjectStore((state) => state.loading)

  const handleDelete = async (project: Project) => {
    if (!window.confirm(`删除项目「${project.name}」？`)) return
    await remove(project.id)
  }

  const handleRun = async (project: Project) => {
    await startRun(project.id)
    navigate(`/projects/${project.id}`)
  }

  if (loading) return <div className="orbit-empty">正在加载…</div>
  if (projects.length === 0) return <div className="orbit-empty">还没有项目，先创建一个。</div>

  return (
    <div className="orbit-grid">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onOpen={(item) => navigate(`/projects/${item.id}`)}
          onRun={handleRun}
          onDelete={handleDelete}
        />
      ))}
    </div>
  )
}
