import { NavLink } from 'react-router-dom'
import { useProjectStore } from '../store/projects'
import type { User } from '../types'

type SidebarProps = {
  user: User | null
  onLogout: () => void
}

export function Sidebar({ user, onLogout }: SidebarProps) {
  const projects = useProjectStore((state) => state.projects)
  const select = useProjectStore((state) => state.select)

  return (
    <aside className="orbit-sidebar">
      <div className="orbit-brand">Orbit</div>

      <nav className="orbit-nav">
        <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : undefined)}>
          工作台
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => (isActive ? 'active' : undefined)}>
          设置
        </NavLink>
      </nav>

      <div className="orbit-sidebar-section">
        <span className="orbit-sidebar-title">项目</span>
        <ul>
          {projects.slice(0, 8).map((project) => (
            <li key={project.id}>
              <NavLink
                to={`/projects/${project.id}`}
                onClick={() => select(project.id)}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
              >
                {project.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <footer className="orbit-sidebar-footer">
        <span>{user?.displayName ?? '未登录'}</span>
        <button type="button" onClick={onLogout}>退出</button>
      </footer>
    </aside>
  )
}
