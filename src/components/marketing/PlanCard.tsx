import { useTranslation } from 'react-i18next'
import { type Plan, type BillingCycle } from '@/data/mock'
import { formatCurrency } from '@/lib/format'
import IconBase from '@/components/ui/IconBase'

interface Props {
  plan: Plan
  cycle: BillingCycle
  current?: boolean
  onSelect?: (plan: Plan) => void
}

export default function PlanCard({ plan, cycle, current, onSelect }: Props) {
  const { t, i18n } = useTranslation()
  const isEnterprise = plan.id === 'enterprise'
  const price = cycle === 'monthly' ? plan.priceMonthly : plan.priceYearly

  const ctaLabel = current
    ? t('plans.current')
    : isEnterprise
      ? t('plans.contactSales')
      : plan.id === 'free'
        ? t('plans.startFree')
        : t('plans.choose')

  return (
    <div
      className={`surface-card relative flex flex-col rounded-2xl border p-6 ${
        plan.popular ? 'border-brand-500 shadow-theme-lg ring-1 ring-brand-500' : ''
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-3 py-1 text-xs font-medium text-white">
          {t('plans.mostPopular')}
        </span>
      )}

      <h3 className="text-lg font-semibold text-heading">{t(`plans.${plan.nameKey}`)}</h3>
      <p className="mt-1 text-sm text-muted">{t(`plans.descriptions.${plan.id}`)}</p>

      <div className="mt-5 flex items-baseline gap-1">
        {isEnterprise ? (
          <span className="text-2xl font-bold text-heading">{t('pricingPage.custom')}</span>
        ) : (
          <>
            <span className="text-3xl font-bold text-heading">{formatCurrency(price, i18n.language)}</span>
            <span className="text-sm text-muted">{t('pricingPage.perMonth')}</span>
          </>
        )}
      </div>
      {!isEnterprise && cycle === 'yearly' && price > 0 && (
        <p className="mt-1 text-xs text-muted">{t('pricingPage.billedYearly')}</p>
      )}

      <button
        type="button"
        onClick={() => onSelect?.(plan)}
        disabled={current}
        className={`mt-6 flex h-11 w-full items-center justify-center rounded-lg text-sm font-medium transition ${
          current
            ? 'cursor-default border border-themed text-muted'
            : plan.popular
              ? 'bg-brand-500 text-white hover:bg-brand-600'
              : 'border border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'
        }`}
      >
        {ctaLabel}
      </button>

      <ul className="mt-6 space-y-3">
        {plan.featureKeys.map((fk) => (
          <li key={fk} className="flex items-start gap-2.5 text-sm text-body">
            <IconBase name="check" size={16} strokeWidth={2.5} className="mt-0.5 text-success-500" />
            {t(`plans.features.${fk}`)}
          </li>
        ))}
      </ul>
    </div>
  )
}
