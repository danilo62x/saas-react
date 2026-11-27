import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PROJECTS, type Project } from '@/data/mock'

const COLORS = ['#465fff', '#12b76a', '#f79009', '#0ba5ec', '#f04438', '#7592ff']

interface ProjectsState {
  projects: Project[]
  workspace: string
  addProject: (name: string) => void
  removeProject: (id: number) => void
  setStatus: (id: number, status: Project['status']) => void
  setWorkspace: (name: string) => void
}

let nextId = 1000

export const useProjectsStore = create<ProjectsState>()(
  persist(
    (set, get) => ({
      projects: PROJECTS,
      workspace: 'Acme Inc.',
      addProject(name) {
        const id = ++nextId
        const color = COLORS[get().projects.length % COLORS.length]
        const project: Project = {
          id,
          name,
          status: 'active',
          progress: 0,
          members: 1,
          updatedAt: new Date().toISOString().slice(0, 10),
          color,
        }
        set({ projects: [project, ...get().projects] })
      },
      removeProject(id) {
        set({ projects: get().projects.filter((p) => p.id !== id) })
      },
      setStatus(id, status) {
        set({ projects: get().projects.map((p) => (p.id === id ? { ...p, status } : p)) })
      },
      setWorkspace(name) {
        set({ workspace: name })
      },
    }),
    { name: 'saas-projects' }
  )
)
