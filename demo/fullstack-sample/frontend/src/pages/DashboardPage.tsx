import { useEffect, useState } from 'react'
import { ProjectList } from '../components/ProjectList'
import { useProjectStore } from '../store/projects'
import { useProjects } from '../hooks/useProjects'

export function DashboardPage() {
  const load = useProjectStore((state) => state.load)
  const add = useProjectStore((state) => state.add)
  const { isLoading, error } = useProjects()
  const [name, setName] = useState('')

  useEffect(() => {
    void load()
  }, [load])

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!name.trim()) return
    await add({ name: name.trim() })
    setName('')
  }

  return (
    <section className="orbit-page">
      <header className="orbit-page-head">
        <h1>工作台</h1>
        <form className="orbit-inline-form" onSubmit={handleCreate}>
          <input value={name} placeholder="新项目名称" onChange={(event) => setName(event.target.value)} />
          <button type="submit">创建</button>
        </form>
      </header>
      {error ? <p className="orbit-error">{(error as Error).message}</p> : null}
      {isLoading ? <div className="orbit-empty">读取中…</div> : <ProjectList />}
    </section>
  )
}
