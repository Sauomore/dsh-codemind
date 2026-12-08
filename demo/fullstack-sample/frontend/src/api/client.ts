import axios, { AxiosError } from 'axios'

export const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:8000/api'

export const http = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

let unauthorizedHandler: (() => void) | null = null

export function onUnauthorized(handler: () => void) {
  unauthorizedHandler = handler
}

http.interceptors.request.use((config) => {
  const token = localStorage.getItem('orbit.token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

http.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('orbit.token')
      unauthorizedHandler?.()
    }
    return Promise.reject(error)
  },
)

export async function request<T>(path: string, options: { method?: string; body?: unknown } = {}): Promise<T> {
  const response = await http.request<T>({
    url: path,
    method: options.method ?? 'GET',
    data: options.body,
  })
  return response.data
}
