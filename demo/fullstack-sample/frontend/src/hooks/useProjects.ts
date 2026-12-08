import { useQuery } from '@tanstack/react-query'
import { listProjects, listRuns } from '../api/projects'
import { useProjectStore } from '../store/projects'

export function useProjects() {
  const query = useQuery({ queryKey: ['projects'], queryFn: listProjects })
  const load = useProjectStore((state) => state.load)

  if (query.data && useProjectStore.getState().projects.length === 0) {
    void load()
  }

  return query
}

export function useProjectRuns(projectId: string) {
  return useQuery({
    queryKey: ['projects', projectId, 'runs'],
    queryFn: () => listRuns(projectId),
    enabled: Boolean(projectId),
  })
}
