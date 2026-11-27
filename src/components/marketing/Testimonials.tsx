import { useTranslation } from 'react-i18next'
import { TESTIMONIALS } from '@/data/mock'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'

export default function Testimonials() {
  const { t } = useTranslation()
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <h2 className="text-center text-3xl font-bold text-heading sm:text-4xl">{t('marketing.testimonialsTitle')}</h2>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <figure key={item.id} className="surface-card flex flex-col rounded-2xl border p-6">
            <div className="flex gap-1 text-warning-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <IconBase key={i} name="star" size={16} className="fill-current" />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-sm text-body">"{t(`testimonials.items.${item.quoteKey}`)}"</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <Avatar name={item.name} size="sm" />
              <div>
                <p className="text-sm font-semibold text-heading">{item.name}</p>
                <p className="text-xs text-muted">{item.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
