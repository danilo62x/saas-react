import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useUiStore } from '@/stores/ui'
import IconBase from '@/components/ui/IconBase'

const COLUMNS: { titleKey: string; links: { key: string; to: string }[] }[] = [
  {
    titleKey: 'marketing.footer.product',
    links: [
      { key: 'marketing.footer.features', to: '/recursos' },
      { key: 'marketing.footer.pricing', to: '/precos' },
      { key: 'marketing.footer.integrations', to: '/recursos' },
      { key: 'marketing.footer.changelog', to: '/recursos' },
    ],
  },
  {
    titleKey: 'marketing.footer.company',
    links: [
      { key: 'marketing.footer.about', to: '/sobre' },
      { key: 'marketing.footer.careers', to: '/sobre' },
      { key: 'marketing.footer.blog', to: '/sobre' },
      { key: 'marketing.footer.contact', to: '/contato' },
    ],
  },
  {
    titleKey: 'marketing.footer.resources',
    links: [
      { key: 'marketing.footer.docs', to: '/recursos' },
      { key: 'marketing.footer.help', to: '/contato' },
      { key: 'marketing.footer.status', to: '/recursos' },
      { key: 'marketing.footer.api', to: '/recursos' },
    ],
  },
  {
    titleKey: 'marketing.footer.legal',
    links: [
      { key: 'marketing.footer.privacy', to: '/sobre' },
      { key: 'marketing.footer.terms', to: '/sobre' },
      { key: 'marketing.footer.security', to: '/sobre' },
    ],
  },
]

export default function MarketingFooter() {
  const { t } = useTranslation()
  const notify = useUiStore((s) => s.notifySuccess)
  const [email, setEmail] = useState('')

  function subscribe(e: FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    notify(t('marketing.footer.newsletterSuccess'))
    setEmail('')
  }

  return (
    <footer className="border-t border-themed bg-card-bg surface-card">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_2fr]">
          <div className="max-w-sm">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-lg font-bold text-white">
                N
              </span>
              <span className="text-lg font-bold text-heading">{t('brand')}</span>
            </Link>
            <p className="mt-4 text-sm text-muted">{t('marketing.footer.tagline')}</p>

            <form onSubmit={subscribe} className="mt-6">
              <p className="text-sm font-semibold text-heading">{t('marketing.footer.newsletterTitle')}</p>
              <p className="mt-1 text-xs text-muted">{t('marketing.footer.newsletterDesc')}</p>
              <div className="mt-3 flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('marketing.footer.newsletterPlaceholder')}
                  className="focus-ring h-10 flex-1 rounded-lg border border-themed bg-transparent px-3 text-sm text-body placeholder:text-muted"
                />
                <button
                  type="submit"
                  className="flex h-10 items-center rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
                >
                  {t('marketing.footer.newsletterCta')}
                </button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.titleKey}>
                <h4 className="text-sm font-semibold text-heading">{t(col.titleKey)}</h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.key}>
                      <Link to={l.to} className="text-sm text-muted transition hover:text-brand-600 dark:hover:text-brand-400">
                        {t(l.key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-themed pt-6 sm:flex-row">
          <p className="text-xs text-muted">{t('marketing.footer.rights')}</p>
          <div className="flex items-center gap-3">
            {['github', 'slack', 'globe'].map((icon) => (
              <a
                key={icon}
                href="#"
                aria-label={icon}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-themed text-muted transition hover:text-brand-500"
              >
                <IconBase name={icon} size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
