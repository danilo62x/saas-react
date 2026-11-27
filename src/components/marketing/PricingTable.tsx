import { useNavigate } from 'react-router-dom'
import { PLANS, type BillingCycle, type Plan } from '@/data/mock'
import { useSubscriptionStore } from '@/stores/subscription'
import { useAuthStore } from '@/stores/auth'
import PlanCard from './PlanCard'

interface Props {
  cycle: BillingCycle
  /** show "current plan" state from subscription store (used on the app/billing context). */
  highlightCurrent?: boolean
  onSelect?: (plan: Plan) => void
}

export default function PricingTable({ cycle, highlightCurrent = false, onSelect }: Props) {
  const navigate = useNavigate()
  const planId = useSubscriptionStore((s) => s.planId)
  const isAuth = useAuthStore((s) => s.user !== null)

  const handleSelect = (plan: Plan) => {
    if (onSelect) return onSelect(plan)
    if (plan.id === 'enterprise') return navigate('/contato')
    navigate(isAuth ? '/app/cobranca' : '/registro')
  }

  return (
    <div className="grid gap-6 lg:grid-cols-4">
      {PLANS.map((plan) => (
        <PlanCard
          key={plan.id}
          plan={plan}
          cycle={cycle}
          current={highlightCurrent && plan.id === planId}
          onSelect={handleSelect}
        />
      ))}
    </div>
  )
}
