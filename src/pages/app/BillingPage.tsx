import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ColumnDef } from '@tanstack/react-table'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useSubscriptionStore } from '@/stores/subscription'
import { useProjectsStore } from '@/stores/projects'
import { useTeamStore } from '@/stores/team'
import { useUiStore } from '@/stores/ui'
import { getPlan, INVOICES, PAYMENT_METHOD, type Invoice, type BillingCycle, type Plan } from '@/data/mock'
import { formatCurrency, formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import DataTable from '@/components/ui/DataTable'
import ModalBase from '@/components/ui/ModalBase'
import Badge from '@/components/ui/Badge'
import IconBase from '@/components/ui/IconBase'
import PricingToggle from '@/components/marketing/PricingToggle'
import PricingTable from '@/components/marketing/PricingTable'

const INV_COLOR = { paid: 'success', pending: 'warning', failed: 'error' } as const

function UsageBar({ label, used, limit }: { label: string; used: number; limit: number }) {
  const unlimited = limit === -1
  const pct = unlimited ? 8 : Math.min(100, Math.round((used / limit) * 100))
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-body">{label}</span>
        <span className="text-muted">
          {used} / {unlimited ? '∞' : limit}
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
        <div className="h-full rounded-full bg-brand-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export default function BillingPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('billing.title'))
  const lang = i18n.language

  const planId = useSubscriptionStore((s) => s.planId)
  const storeCycle = useSubscriptionStore((s) => s.cycle)
  const canceled = useSubscriptionStore((s) => s.canceled)
  const setPlan = useSubscriptionStore((s) => s.setPlan)
  const setCycle = useSubscriptionStore((s) => s.setCycle)
  const cancel = useSubscriptionStore((s) => s.cancel)
  const resume = useSubscriptionStore((s) => s.resume)

  const projects = useProjectsStore((s) => s.projects)
  const members = useTeamStore((s) => s.members)
  const notify = useUiStore((s) => s.notifySuccess)

  const plan = getPlan(planId)

  const [changeOpen, setChangeOpen] = useState(false)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [modalCycle, setModalCycle] = useState<BillingCycle>(storeCycle)

  const price = storeCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly

  const selectPlan = (p: Plan) => {
    setPlan(p.id)
    setCycle(modalCycle)
    notify(t('billing.planChanged', { plan: t(`plans.${p.nameKey}`) }))
    setChangeOpen(false)
  }

  const columns = useMemo<ColumnDef<Invoice>[]>(
    () => [
      { accessorKey: 'id', header: t('billing.invoiceColumns.id'), cell: ({ getValue }) => <span className="font-medium text-heading">{getValue<string>()}</span> },
      { accessorKey: 'date', header: t('billing.invoiceColumns.date'), cell: ({ getValue }) => formatDate(getValue<string>(), lang) },
      { accessorKey: 'plan', header: t('billing.invoiceColumns.plan') },
      { accessorKey: 'amount', header: t('billing.invoiceColumns.amount'), cell: ({ getValue }) => formatCurrency(getValue<number>(), lang) },
      {
        accessorKey: 'status',
        header: t('billing.invoiceColumns.status'),
        cell: ({ getValue }) => {
          const s = getValue<Invoice['status']>()
          return <Badge color={INV_COLOR[s]}>{t(`billing.invoiceStatus.${s}`)}</Badge>
        },
      },
      {
        id: 'actions',
        header: t('billing.invoiceColumns.actions'),
        enableSorting: false,
        cell: () => (
          <button
            type="button"
            onClick={() => notify(t('billing.downloadStarted'))}
            className="inline-flex items-center gap-1.5 text-sm text-brand-500 hover:text-brand-600"
          >
            <IconBase name="download" size={16} />
            {t('common.download')}
          </button>
        ),
      },
    ],
    [t, lang, notify]
  )

  return (
    <>
      <PageHeader
        title={t('billing.title')}
        subtitle={t('billing.subtitle')}
        crumbs={[{ label: t('appNav.dashboard'), href: '/app' }, { label: t('billing.title') }]}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Current plan */}
        <div className="surface-card rounded-2xl border p-6 lg:col-span-2">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm text-muted">{t('billing.currentPlan')}</p>
              <div className="mt-1 flex items-center gap-2">
                <h2 className="text-2xl font-bold text-heading">{t(`plans.${plan.nameKey}`)}</h2>
                {canceled && <Badge color="error">{t('billing.canceled')}</Badge>}
              </div>
              <p className="mt-1 text-sm text-muted">
                {plan.id === 'enterprise' ? t('pricingPage.custom') : `${formatCurrency(price, lang)} ${t('pricingPage.perMonth')}`}
              </p>
              {!canceled && <p className="mt-2 text-xs text-muted">{t('billing.renews')}</p>}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setModalCycle(storeCycle)
                  setChangeOpen(true)
                }}
                className="flex h-10 items-center rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
              >
                {t('billing.changePlan')}
              </button>
            </div>
          </div>

          {canceled ? (
            <div className="mt-5 flex flex-col gap-3 rounded-xl bg-error-50 p-4 dark:bg-error-500/10 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-error-600 dark:text-error-500">{t('billing.canceledNotice')}</p>
              <button
                type="button"
                onClick={() => {
                  resume()
                  notify(t('billing.resumed'))
                }}
                className="flex h-9 items-center justify-center rounded-lg bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-600"
              >
                {t('billing.resume')}
              </button>
            </div>
          ) : (
            <div className="mt-5">
              <button
                type="button"
                onClick={() => setCancelOpen(true)}
                className="text-sm font-medium text-error-500 hover:text-error-600"
              >
                {t('billing.cancel')}
              </button>
            </div>
          )}
        </div>

        {/* Payment method */}
        <div className="surface-card rounded-2xl border p-6">
          <p className="text-sm font-semibold text-heading">{t('billing.paymentTitle')}</p>
          <div className="mt-4 rounded-xl border border-themed p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-14 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15">
                <IconBase name="credit-card" size={20} />
              </span>
              <div>
                <p className="text-sm font-medium text-heading">
                  {PAYMENT_METHOD.brand} •••• {PAYMENT_METHOD.last4}
                </p>
                <p className="text-xs text-muted">{t('billing.expires', { month: PAYMENT_METHOD.expMonth, year: PAYMENT_METHOD.expYear })}</p>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => notify(t('billing.cardUpdated'))}
            className="mt-4 flex h-10 w-full items-center justify-center rounded-lg border border-themed text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            {t('billing.updateCard')}
          </button>
        </div>
      </div>

      {/* Usage */}
      <div className="mt-5 surface-card rounded-2xl border p-6">
        <p className="text-sm font-semibold text-heading">{t('billing.usageTitle')}</p>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <UsageBar label={t('dashboard.usage.projects')} used={projects.length} limit={plan.limits.projects} />
          <UsageBar label={t('dashboard.usage.members')} used={members.length} limit={plan.limits.members} />
          <UsageBar label={t('dashboard.usage.storage')} used={plan.limits.storageGb === -1 ? 120 : Math.round(plan.limits.storageGb * 0.42)} limit={plan.limits.storageGb} />
          <UsageBar label={t('dashboard.usage.api')} used={plan.limits.apiCallsK === -1 ? 340 : Math.round(plan.limits.apiCallsK * 0.63)} limit={plan.limits.apiCallsK} />
        </div>
      </div>

      {/* Invoices */}
      <div className="mt-5">
        <h3 className="mb-3 text-base font-semibold text-heading">{t('billing.invoicesTitle')}</h3>
        <DataTable columns={columns} data={INVOICES} pageSize={10} searchable={false} />
      </div>

      {/* Change plan modal */}
      <ModalBase open={changeOpen} onClose={() => setChangeOpen(false)} title={t('billing.changePlanModalTitle')} size="xl">
        <div className="mb-6">
          <PricingToggle cycle={modalCycle} onChange={setModalCycle} />
        </div>
        <PricingTable cycle={modalCycle} highlightCurrent onSelect={selectPlan} />
      </ModalBase>

      {/* Cancel confirm modal */}
      <ModalBase
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        title={t('billing.cancelConfirmTitle')}
        size="sm"
        footer={(close) => (
          <>
            <button
              type="button"
              onClick={close}
              className="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              {t('common.cancel')}
            </button>
            <button
              type="button"
              onClick={() => {
                cancel()
                notify(t('billing.canceled'))
                setCancelOpen(false)
              }}
              className="rounded-lg bg-error-500 px-4 py-2 text-sm font-medium text-white hover:bg-error-600"
            >
              {t('billing.cancel')}
            </button>
          </>
        )}
      >
        <p className="text-sm text-muted">{t('billing.cancelConfirmDesc')}</p>
      </ModalBase>
    </>
  )
}
