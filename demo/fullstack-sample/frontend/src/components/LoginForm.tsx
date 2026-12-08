import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export function LoginForm() {
  const [email, setEmail] = useState('demo@orbit.dev')
  const [password, setPassword] = useState('')
  const { login, loading, error } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await login(email, password)
    navigate('/dashboard')
  }

  return (
    <form className="orbit-form" onSubmit={handleSubmit}>
      <label>
        邮箱
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
      </label>
      <label>
        密码
        <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
      </label>
      {error ? <p className="orbit-error">{error}</p> : null}
      <button type="submit" disabled={loading}>{loading ? '登录中…' : '登录'}</button>
    </form>
  )
}
