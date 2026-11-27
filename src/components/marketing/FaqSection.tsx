import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import IconBase from '@/components/ui/IconBase'

interface Props {
  title: string
  /** i18n key prefix; expects `<prefix>.q1/a1 ...` */
  prefix: string
  count: number
}

export default function FaqSection({ title, prefix, count }: Props) {
  const { t } = useTranslation()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <h2 className="text-center text-3xl font-bold text-heading sm:text-4xl">{title}</h2>
      <div className="mt-10 space-y-3">
        {Array.from({ length: count }).map((_, i) => {
          const n = i + 1
          const isOpen = open === i
          return (
            <div key={n} className="surface-card overflow-hidden rounded-xl border">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-sm font-medium text-heading">{t(`${prefix}.q${n}`)}</span>
                <IconBase
                  name="chevron-down"
                  size={18}
                  className={`shrink-0 text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && <p className="px-5 pb-4 text-sm text-muted">{t(`${prefix}.a${n}`)}</p>}
            </div>
          )
        })}
      </div>
    </section>
  )
}
