import { useTranslation } from 'react-i18next'
import { CLIENT_LOGOS } from '@/data/mock'

export default function LogosStrip() {
  const { t } = useTranslation()
  return (
    <section className="border-y border-themed bg-card-bg surface-card">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-wider text-muted">{t('marketing.clients')}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {CLIENT_LOGOS.map((logo) => (
            <span key={logo} className="text-xl font-bold text-gray-400 transition hover:text-heading dark:text-gray-600">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
