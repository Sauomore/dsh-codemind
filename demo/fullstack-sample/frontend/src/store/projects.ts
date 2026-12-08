import { create } from 'zustand'
import { createProject, deleteProject, listProjects, updateProject } from '../api/projects'
import type { Project, ProjectInput } from '../types'

type ProjectState = {
  projects: Project[]
  loading: boolean
  error: string | null
  selectedId: string | null
  load: () => Promise<void>
  add: (input: ProjectInput) => Promise<void>
  rename: (id: string, name: string) => Promise<void>
  remove: (id: string) => Promise<void>
  select: (id: string | null) => void
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  loading: false,
  error: null,
  selectedId: null,

  async load() {
    set({ loading: true, error: null })
    try {
      const projects = await listProjects()
      set({ projects, loading: false })
    } catch (error) {
      set({ loading: false, error: (error as Error).message })
    }
  },

  async add(input) {
    const project = await createProject(input)
    set({ projects: [project, ...get().projects] })
  },

  async rename(id, name) {
    const updated = await updateProject(id, { name })
    set({ projects: get().projects.map((project) => (project.id === id ? updated : project)) })
  },

  async remove(id) {
    await deleteProject(id)
    set({ projects: get().projects.filter((project) => project.id !== id) })
  },

  select(id) {
    set({ selectedId: id })
  },
}))
