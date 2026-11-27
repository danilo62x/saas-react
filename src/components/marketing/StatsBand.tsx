import { useTranslation } from 'react-i18next'
import { MARKETING_STATS } from '@/data/mock'

export default function StatsBand() {
  const { t } = useTranslation()
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-6 rounded-3xl bg-brand-500 p-10 text-center text-white lg:grid-cols-4">
        {MARKETING_STATS.map((s) => (
          <div key={s.labelKey}>
            <p className="text-3xl font-bold sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-white/80">{t(`marketing.stats.${s.labelKey}`)}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
