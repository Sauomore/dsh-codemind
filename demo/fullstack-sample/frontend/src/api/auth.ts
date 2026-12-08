import { request } from './client'
import type { Session, User } from '../types'

export async function login(email: string, password: string): Promise<Session> {
  const data = await request<Session>('/auth/login', { method: 'POST', body: { email, password } })
  localStorage.setItem('orbit.token', data.token)
  return data
}

export async function logout(): Promise<void> {
  await request<void>('/auth/logout', { method: 'POST' })
  localStorage.removeItem('orbit.token')
}

export async function fetchMe(): Promise<User> {
  return request<User>('/auth/me')
}

export async function refreshToken(): Promise<{ token: string }> {
  return request<{ token: string }>('/auth/refresh', { method: 'POST' })
}
