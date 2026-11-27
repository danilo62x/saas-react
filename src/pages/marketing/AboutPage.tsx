import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { MARKETING_STATS } from '@/data/mock'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'
import CtaSection from '@/components/marketing/CtaSection'

const VALUES = ['v1', 'v2', 'v3']
const VALUE_ICONS: Record<string, string> = { v1: 'users', v2: 'eye', v3: 'star' }
const TEAM = [
  { name: 'Ana Martins', role: 'CEO' },
  { name: 'Rafael Dias', role: 'CTO' },
  { name: 'Júlia Nunes', role: 'Head of Product' },
  { name: 'Bruno Lima', role: 'Head of Design' },
]

export default function AboutPage() {
  const { t } = useTranslation()
  usePageTitle(t('about.title'))

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-8 text-center sm:px-6 lg:px-8">
        <h1 className="mx-auto max-w-3xl text-4xl font-bold text-heading sm:text-5xl">{t('about.title')}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-muted">{t('about.subtitle')}</p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="surface-card rounded-2xl border p-8 text-center">
          <h2 className="text-2xl font-bold text-heading">{t('about.missionTitle')}</h2>
          <p className="mt-4 text-muted">{t('about.mission')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-heading sm:text-3xl">{t('about.valuesTitle')}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v} className="surface-card rounded-2xl border p-6 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase name={VALUE_ICONS[v]} size={24} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-heading">{t(`about.values.${v}.title`)}</h3>
              <p className="mt-2 text-sm text-muted">{t(`about.values.${v}.desc`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-themed bg-card-bg surface-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-heading sm:text-3xl">{t('about.statsTitle')}</h2>
          <div className="mt-10 grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
            {MARKETING_STATS.map((s) => (
              <div key={s.labelKey}>
                <p className="text-3xl font-bold text-brand-500 sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-sm text-muted">{t(`marketing.stats.${s.labelKey}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-heading sm:text-3xl">{t('about.teamTitle')}</h2>
        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
          {TEAM.map((m) => (
            <div key={m.name} className="surface-card flex flex-col items-center rounded-2xl border p-6 text-center">
              <Avatar name={m.name} size="xl" />
              <p className="mt-4 text-sm font-semibold text-heading">{m.name}</p>
              <p className="text-xs text-muted">{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  )
}
