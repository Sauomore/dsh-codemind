import { create } from 'zustand'
import { fetchMe, login as loginRequest, logout as logoutRequest } from '../api/auth'
import type { User } from '../types'

type AuthState = {
  token: string | null
  user: User | null
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  restore: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem('orbit.token'),
  user: null,
  loading: false,
  error: null,

  async login(email, password) {
    set({ loading: true, error: null })
    try {
      const session = await loginRequest(email, password)
      set({ token: session.token, user: session.user, loading: false })
      localStorage.setItem('orbit.token', session.token)
    } catch (error) {
      set({ loading: false, error: (error as Error).message })
    }
  },

  async logout() {
    try {
      await logoutRequest()
    } finally {
      set({ token: null, user: null })
    }
  },

  async restore() {
    const token = localStorage.getItem('orbit.token')
    if (!token) return
    set({ loading: true })
    try {
      const user = await fetchMe()
      set({ token, user, loading: false })
    } catch {
      set({ token: null, user: null, loading: false })
    }
  },
}))
