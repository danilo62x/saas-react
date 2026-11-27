import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useProjectsStore } from '@/stores/projects'
import { useTeamStore } from '@/stores/team'
import { useSubscriptionStore } from '@/stores/subscription'
import { useUiStore } from '@/stores/ui'
import { PLANS, type PlanId } from '@/data/mock'
import { formatCurrency } from '@/lib/format'
import Steps from '@/components/ui/Steps'
import IconBase from '@/components/ui/IconBase'

export default function OnboardingPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('onboarding.title'))
  const navigate = useNavigate()

  const user = useAuthStore((s) => s.user)
  const updateProfile = useAuthStore((s) => s.updateProfile)
  const completeOnboarding = useAuthStore((s) => s.completeOnboarding)
  const setWorkspace = useProjectsStore((s) => s.setWorkspace)
  const invite = useTeamStore((s) => s.invite)
  const setPlan = useSubscriptionStore((s) => s.setPlan)
  const notify = useUiStore((s) => s.notifySuccess)

  const [current, setCurrent] = useState(1)
  const [name, setName] = useState(user?.name ?? '')
  const [role, setRole] = useState('')
  const [workspace, setWorkspaceName] = useState(user?.company ?? '')
  const [size, setSize] = useState('1-10')
  const [emails, setEmails] = useState<string[]>([])
  const [emailInput, setEmailInput] = useState('')
  const [plan, setSelectedPlan] = useState<PlanId>('pro')

  const steps = [
    { label: t('onboarding.steps.profile') },
    { label: t('onboarding.steps.workspace') },
    { label: t('onboarding.steps.team') },
    { label: t('onboarding.steps.plan') },
  ]
  const total = steps.length

  const addEmail = () => {
    const e = emailInput.trim()
    if (e && !emails.includes(e)) {
      setEmails((list) => [...list, e])
      setEmailInput('')
    }
  }

  const finish = () => {
    updateProfile({ name, role: role || user?.role || '' })
    if (workspace.trim()) setWorkspace(workspace.trim())
    emails.forEach((e) => invite(e, 'member'))
    setPlan(plan)
    completeOnboarding()
    notify(t('onboarding.finished'))
    navigate('/app')
  }

  const next = () => (current < total ? setCurrent(current + 1) : finish())
  const back = () => current > 1 && setCurrent(current - 1)

  return (
    <div className="min-h-screen px-4 py-10" style={{ backgroundColor: 'var(--tx-body-bg)' }}>
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 flex items-center justify-between">
          <span className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 font-bold text-white">N</span>
            <span className="text-lg font-semibold text-heading">{t('brand')}</span>
          </span>
          <button
            type="button"
            onClick={() => {
              completeOnboarding()
              navigate('/app')
            }}
            className="text-sm font-medium text-muted hover:text-body"
          >
            {t('onboarding.skip')}
          </button>
        </div>

        <div className="mb-2 text-center text-xs font-medium text-muted">{t('onboarding.step', { current, total })}</div>
        <div className="mb-10">
          <Steps steps={steps} current={current} />
        </div>

        <div className="surface-card rounded-2xl border p-6 md:p-8">
          {current === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-heading">{t('onboarding.profile.title')}</h2>
                <p className="mt-1 text-sm text-muted">{t('onboarding.profile.desc')}</p>
              </div>
              <Field label={t('onboarding.profile.name')} value={name} onChange={setName} />
              <Field label={t('onboarding.profile.role')} value={role} onChange={setRole} />
            </div>
          )}

          {current === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-heading">{t('onboarding.workspace.title')}</h2>
                <p className="mt-1 text-sm text-muted">{t('onboarding.workspace.desc')}</p>
              </div>
              <Field label={t('onboarding.workspace.name')} value={workspace} onChange={setWorkspaceName} />
              <div>
                <label className="mb-2 block text-sm font-medium text-heading">{t('onboarding.workspace.size')}</label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="focus-ring h-11 w-full rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body"
                >
                  {['1-10', '11-50', '51-200', '200+'].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {current === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-heading">{t('onboarding.teamStep.title')}</h2>
                <p className="mt-1 text-sm text-muted">{t('onboarding.teamStep.desc')}</p>
              </div>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addEmail())}
                  placeholder={t('onboarding.teamStep.placeholder')}
                  className="focus-ring h-11 flex-1 rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body placeholder:text-muted"
                />
                <button
                  type="button"
                  onClick={addEmail}
                  className="flex h-11 items-center rounded-lg border border-themed px-4 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  {t('onboarding.teamStep.add')}
                </button>
              </div>
              <ul className="space-y-2">
                {emails.map((e) => (
                  <li key={e} className="flex items-center justify-between rounded-lg border border-themed px-3.5 py-2 text-sm text-body">
                    <span className="flex items-center gap-2">
                      <IconBase name="mail" size={16} className="text-muted" />
                      {e}
                    </span>
                    <button type="button" onClick={() => setEmails((l) => l.filter((x) => x !== e))} className="text-gray-400 hover:text-error-500">
                      <IconBase name="x" size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {current === 4 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-heading">{t('onboarding.plan.title')}</h2>
                <p className="mt-1 text-sm text-muted">{t('onboarding.plan.desc')}</p>
              </div>
              <div className="space-y-3">
                {PLANS.filter((p) => p.id !== 'enterprise').map((p) => {
                  const active = plan === p.id
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPlan(p.id)}
                      className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
                        active ? 'border-brand-500 ring-1 ring-brand-500' : 'border-themed hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-heading">{t(`plans.${p.nameKey}`)}</p>
                        <p className="text-xs text-muted">{t(`plans.descriptions.${p.id}`)}</p>
                      </div>
                      <span className="text-sm font-bold text-heading">
                        {formatCurrency(p.priceMonthly, i18n.language)}
                        <span className="text-xs font-normal text-muted">{t('pricingPage.perMonth')}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={back}
              disabled={current === 1}
              className="flex h-11 items-center rounded-lg border border-themed px-5 text-sm font-medium text-body transition hover:bg-gray-50 disabled:opacity-40 dark:hover:bg-gray-800"
            >
              {t('onboarding.back')}
            </button>
            <button
              type="button"
              onClick={next}
              className="flex h-11 items-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white transition hover:bg-brand-600"
            >
              {current === total ? t('onboarding.finish') : t('onboarding.next')}
              <IconBase name="arrow-right" size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-heading">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="focus-ring h-11 w-full rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body"
      />
    </div>
  )
}
