import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { type BillingCycle, type PlanId } from '@/data/mock'

interface SubscriptionState {
  planId: PlanId
  cycle: BillingCycle
  canceled: boolean
  setPlan: (id: PlanId) => void
  setCycle: (cycle: BillingCycle) => void
  toggleCycle: () => void
  cancel: () => void
  resume: () => void
}

export const useSubscriptionStore = create<SubscriptionState>()(
  persist(
    (set, get) => ({
      planId: 'pro',
      cycle: 'monthly',
      canceled: false,
      setPlan(id) {
        set({ planId: id, canceled: false })
      },
      setCycle(cycle) {
        set({ cycle })
      },
      toggleCycle() {
        set({ cycle: get().cycle === 'monthly' ? 'yearly' : 'monthly' })
      },
      cancel() {
        set({ canceled: true })
      },
      resume() {
        set({ canceled: false })
      },
    }),
    { name: 'saas-subscription' }
  )
)
