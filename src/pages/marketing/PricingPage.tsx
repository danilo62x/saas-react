import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { PLANS, type BillingCycle } from '@/data/mock'
import PricingToggle from '@/components/marketing/PricingToggle'
import PricingTable from '@/components/marketing/PricingTable'
import FaqSection from '@/components/marketing/FaqSection'
import IconBase from '@/components/ui/IconBase'

type Row = { labelKey: string; get: (limit: number) => string | boolean }

const fmt = (t: (k: string) => string) => (limit: number) =>
  limit === -1 ? t('pricingPage.compare.unlimited') : String(limit)

export default function PricingPage() {
  const { t } = useTranslation()
  usePageTitle(t('pricingPage.title'))
  const [cycle, setCycle] = useState<BillingCycle>('monthly')

  const limitFmt = fmt(t)
  const rows: Row[] = [
    { labelKey: 'projects', get: (l) => limitFmt(l) },
    { labelKey: 'members', get: (l) => limitFmt(l) },
    { labelKey: 'storage', get: (l) => (l === -1 ? t('pricingPage.compare.unlimited') : `${l} GB`) },
    { labelKey: 'api', get: (l) => (l === -1 ? t('pricingPage.compare.unlimited') : `${l}k`) },
  ]

  const boolRows: { labelKey: string; ids: string[] }[] = [
    { labelKey: 'analytics', ids: ['pro', 'business', 'enterprise'] },
    { labelKey: 'sso', ids: ['business', 'enterprise'] },
  ]

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-8 text-center sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-heading sm:text-5xl">{t('pricingPage.title')}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-muted">{t('pricingPage.subtitle')}</p>
        <div className="mt-8">
          <PricingToggle cycle={cycle} onChange={setCycle} />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PricingTable cycle={cycle} />
      </div>

      {/* Comparison table */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-heading sm:text-3xl">{t('pricingPage.compareTitle')}</h2>
        <div className="surface-card mt-10 overflow-x-auto rounded-2xl border">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-themed">
                <th className="px-5 py-4 font-medium text-muted"></th>
                {PLANS.map((p) => (
                  <th key={p.id} className="px-5 py-4 text-center font-semibold text-heading">
                    {t(`plans.${p.nameKey}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.labelKey} className="border-b border-themed last:border-0">
                  <td className="px-5 py-3 font-medium text-body">{t(`pricingPage.compare.${row.labelKey}`)}</td>
                  {PLANS.map((p) => {
                    const key = row.labelKey === 'storage' ? 'storageGb' : row.labelKey === 'api' ? 'apiCallsK' : (row.labelKey as 'projects' | 'members')
                    return (
                      <td key={p.id} className="px-5 py-3 text-center text-muted">
                        {row.get(p.limits[key])}
                      </td>
                    )
                  })}
                </tr>
              ))}
              {boolRows.map((row) => (
                <tr key={row.labelKey} className="border-b border-themed last:border-0">
                  <td className="px-5 py-3 font-medium text-body">{t(`pricingPage.compare.${row.labelKey}`)}</td>
                  {PLANS.map((p) => (
                    <td key={p.id} className="px-5 py-3 text-center">
                      {row.ids.includes(p.id) ? (
                        <IconBase name="check" size={18} strokeWidth={2.5} className="mx-auto text-success-500" />
                      ) : (
                        <IconBase name="minus" size={16} className="mx-auto text-gray-300 dark:text-gray-600" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <FaqSection title={t('pricingPage.faqTitle')} prefix="pricingPage.faq" count={3} />
    </>
  )
}
