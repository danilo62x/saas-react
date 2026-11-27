import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { MEMBERS, type Member, type MemberRole } from '@/data/mock'

interface TeamState {
  members: Member[]
  invite: (email: string, role: MemberRole) => void
  setRole: (id: number, role: MemberRole) => void
  remove: (id: number) => void
}

let nextId = 1000

export const useTeamStore = create<TeamState>()(
  persist(
    (set, get) => ({
      members: MEMBERS,
      invite(email, role) {
        const id = ++nextId
        const name = email.split('@')[0].replace(/[._-]/g, ' ')
        const member: Member = {
          id,
          name: name.charAt(0).toUpperCase() + name.slice(1),
          email,
          role,
          status: 'pending',
          joinedAt: new Date().toISOString().slice(0, 10),
        }
        set({ members: [...get().members, member] })
      },
      setRole(id, role) {
        set({ members: get().members.map((m) => (m.id === id ? { ...m, role } : m)) })
      },
      remove(id) {
        set({ members: get().members.filter((m) => m.id !== id) })
      },
    }),
    { name: 'saas-team' }
  )
)
