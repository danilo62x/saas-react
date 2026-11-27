import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import IconBase from '@/components/ui/IconBase'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[480px] w-[800px] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-500/10" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 text-center sm:px-6 lg:px-8 lg:pt-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-themed bg-card-bg px-3 py-1 text-xs font-medium text-brand-600 surface-card dark:text-brand-400">
          <IconBase name="zap" size={14} />
          {t('marketing.hero.badge')}
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight text-heading sm:text-5xl lg:text-title-md">
          {t('marketing.hero.title')}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-muted sm:text-lg">{t('marketing.hero.subtitle')}</p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/registro"
            className="flex h-12 items-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white shadow-theme-md transition hover:bg-brand-600"
          >
            {t('marketing.hero.ctaPrimary')}
            <IconBase name="arrow-right" size={16} />
          </Link>
          <Link
            to="/recursos"
            className="flex h-12 items-center gap-2 rounded-lg border border-themed px-6 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <IconBase name="activity" size={16} />
            {t('marketing.hero.ctaSecondary')}
          </Link>
        </div>
        <p className="mt-4 text-xs text-muted">{t('marketing.hero.noCard')}</p>

        {/* App preview mock */}
        <div className="relative mx-auto mt-14 max-w-5xl">
          <div className="surface-card overflow-hidden rounded-2xl border shadow-theme-xl">
            <div className="flex items-center gap-1.5 border-b border-themed px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-error-400" />
              <span className="h-3 w-3 rounded-full bg-warning-400" />
              <span className="h-3 w-3 rounded-full bg-success-400" />
              <span className="ml-3 text-xs text-muted">app.nimbus.io/dashboard</span>
            </div>
            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-4">
              {[
                { label: 'MRR', value: 'R$ 48.250', accent: 'text-brand-500' },
                { label: 'Usuários', value: '2.840', accent: 'text-success-600' },
                { label: 'Churn', value: '1,8%', accent: 'text-warning-600' },
                { label: 'Conversão', value: '4,6%', accent: 'text-blue-light-500' },
              ].map((k) => (
                <div key={k.label} className="rounded-xl border border-themed p-4 text-left">
                  <p className="text-xs text-muted">{k.label}</p>
                  <p className={`mt-1 text-xl font-bold ${k.accent}`}>{k.value}</p>
                </div>
              ))}
              <div className="col-span-1 flex h-40 items-end gap-2 rounded-xl border border-themed p-4 sm:col-span-4">
                {[40, 65, 50, 80, 70, 95, 85, 100, 90, 75, 88, 110].map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t bg-brand-500/70"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
