import { request } from './client'
import type { Project, ProjectInput, RunRecord } from '../types'

export async function listProjects(): Promise<Project[]> {
  return request<Project[]>('/projects')
}

export async function getProject(projectId: string): Promise<Project> {
  return request<Project>(`/projects/${projectId}`)
}

export async function createProject(input: ProjectInput): Promise<Project> {
  return request<Project>('/projects', { method: 'POST', body: input })
}

export async function updateProject(projectId: string, input: Partial<ProjectInput>): Promise<Project> {
  return request<Project>(`/projects/${projectId}`, { method: 'PATCH', body: input })
}

export async function deleteProject(projectId: string): Promise<void> {
  await request<void>(`/projects/${projectId}`, { method: 'DELETE' })
}

export async function listRuns(projectId: string): Promise<RunRecord[]> {
  return request<RunRecord[]>(`/projects/${projectId}/runs`)
}

export async function startRun(projectId: string): Promise<RunRecord> {
  return request<RunRecord>(`/projects/${projectId}/runs`, { method: 'POST' })
}
