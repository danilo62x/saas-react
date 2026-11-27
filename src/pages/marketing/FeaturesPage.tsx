import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import IconBase from '@/components/ui/IconBase'
import CtaSection from '@/components/marketing/CtaSection'

const SECTIONS: { key: string; icon: string }[] = [
  { key: 'analytics', icon: 'chart' },
  { key: 'collaboration', icon: 'users' },
  { key: 'automation', icon: 'zap' },
  { key: 'security', icon: 'shield-check' },
]

export default function FeaturesPage() {
  const { t } = useTranslation()
  usePageTitle(t('featuresPage.title'))

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-8 text-center sm:px-6 lg:px-8">
        <h1 className="mx-auto max-w-3xl text-4xl font-bold text-heading sm:text-5xl">{t('featuresPage.title')}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-muted">{t('featuresPage.subtitle')}</p>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-12 sm:px-6 lg:px-8">
        {SECTIONS.map((s, i) => {
          const points = t(`featuresPage.sections.${s.key}.points`, { returnObjects: true }) as string[]
          return (
            <section
              key={s.key}
              className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
            >
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                  <IconBase name={s.icon} size={24} />
                </span>
                <h2 className="mt-5 text-2xl font-bold text-heading sm:text-3xl">{t(`featuresPage.sections.${s.key}.title`)}</h2>
                <p className="mt-3 text-muted">{t(`featuresPage.sections.${s.key}.desc`)}</p>
                <ul className="mt-6 space-y-3">
                  {points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-body">
                      <IconBase name="check-circle" size={18} className="text-success-500" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="surface-card flex h-64 items-center justify-center rounded-2xl border">
                <IconBase name={s.icon} size={72} className="text-brand-500/30" />
              </div>
            </section>
          )
        })}
      </div>

      <CtaSection />
    </>
  )
}
