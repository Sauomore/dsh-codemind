import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

export function SettingsPage() {
  const { user, logout } = useAuth()
  const [apiBase, setApiBase] = useState(localStorage.getItem('orbit.apiBase') ?? '')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    localStorage.setItem('orbit.apiBase', apiBase)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <section className="orbit-page">
      <h1>设置</h1>
      <dl className="orbit-detail">
        <dt>账号</dt><dd>{user?.email ?? '未登录'}</dd>
        <dt>角色</dt><dd>{user?.role ?? '—'}</dd>
      </dl>
      <label className="orbit-field">
        API 地址
        <input value={apiBase} placeholder="http://localhost:8000/api" onChange={(event) => setApiBase(event.target.value)} />
      </label>
      <button type="button" onClick={handleSave}>保存</button>
      {saved ? <span className="orbit-hint">已保存</span> : null}
      <hr />
      <button type="button" className="danger" onClick={logout}>退出登录</button>
    </section>
  )
}
