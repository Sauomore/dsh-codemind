export type User = {
  id: string
  email: string
  displayName: string
  role: 'owner' | 'member' | 'viewer'
  createdAt: string
}

export type Session = {
  token: string
  expiresAt: string
  user: User
}

export type Project = {
  id: string
  name: string
  slug: string
  description: string
  status: 'active' | 'paused' | 'archived'
  ownerId: string
  createdAt: string
  updatedAt: string
}

export type ProjectInput = {
  name: string
  description?: string
  status?: Project['status']
}

export type RunRecord = {
  id: string
  projectId: string
  status: 'queued' | 'running' | 'succeeded' | 'failed'
  startedAt: string
  finishedAt: string | null
  logUrl: string | null
}
