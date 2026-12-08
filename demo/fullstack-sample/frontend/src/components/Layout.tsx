import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { useAuth } from '../hooks/useAuth'

export function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="orbit-shell">
      <Sidebar user={user} onLogout={handleLogout} />
      <main className="orbit-main">
        <header className="orbit-topbar">
          <nav className="orbit-breadcrumb">
            <NavLink to="/dashboard">工作台</NavLink>
          </nav>
        </header>
        <Outlet />
      </main>
    </div>
  )
}
