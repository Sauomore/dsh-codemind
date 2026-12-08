import { useEffect } from 'react'
import { useAuthStore } from '../store/session'

export function useAuth() {
  const token = useAuthStore((state) => state.token)
  const user = useAuthStore((state) => state.user)
  const loading = useAuthStore((state) => state.loading)
  const error = useAuthStore((state) => state.error)
  const login = useAuthStore((state) => state.login)
  const logout = useAuthStore((state) => state.logout)
  const restore = useAuthStore((state) => state.restore)

  useEffect(() => {
    if (token && !user) {
      void restore()
    }
  }, [token, user, restore])

  return { token, user, loading, error, login, logout }
}
