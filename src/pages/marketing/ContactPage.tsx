import { useTranslation } from 'react-i18next'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useUiStore } from '@/stores/ui'
import { TextField, TextAreaField } from '@/components/ui/FormikField'
import IconBase from '@/components/ui/IconBase'

const INFO: { key: string; icon: string; value: string }[] = [
  { key: 'email', icon: 'mail', value: 'contato@nimbus.io' },
  { key: 'phone', icon: 'phone', value: '+55 11 4000-0000' },
  { key: 'address', icon: 'map-pin', value: '' },
]

export default function ContactPage() {
  const { t } = useTranslation()
  usePageTitle(t('contact.title'))
  const notify = useUiStore((s) => s.notifySuccess)

  const schema = Yup.object({
    name: Yup.string().required(t('contact.form.errors.name')),
    email: Yup.string().email(t('contact.form.errors.email')).required(t('contact.form.errors.email')),
    subject: Yup.string().required(t('contact.form.errors.subject')),
    message: Yup.string().min(10, t('contact.form.errors.message')).required(t('contact.form.errors.message')),
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold text-heading sm:text-5xl">{t('contact.title')}</h1>
        <p className="mx-auto mt-5 max-w-xl text-muted">{t('contact.subtitle')}</p>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div className="space-y-4">
          {INFO.map((i) => (
            <div key={i.key} className="surface-card flex items-start gap-4 rounded-2xl border p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase name={i.icon} size={20} />
              </span>
              <div>
                <p className="text-sm font-semibold text-heading">{t(`contact.info.${i.key}`)}</p>
                <p className="mt-0.5 text-sm text-muted">{i.key === 'address' ? t('contact.info.addressValue') : i.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="surface-card rounded-2xl border p-6 md:p-8">
          <Formik
            initialValues={{ name: '', email: '', subject: '', message: '' }}
            validationSchema={schema}
            onSubmit={(values, { resetForm, setSubmitting }) => {
              setTimeout(() => {
                notify(t('contact.form.success'))
                resetForm()
                setSubmitting(false)
              }, 600)
            }}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField name="name" label={t('contact.form.name')} />
                  <TextField name="email" type="email" label={t('contact.form.email')} />
                </div>
                <TextField name="subject" label={t('contact.form.subject')} />
                <TextAreaField name="message" label={t('contact.form.message')} rows={5} />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex h-11 w-full items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white transition hover:bg-brand-600 disabled:opacity-60"
                >
                  {isSubmitting ? t('contact.form.sending') : t('contact.form.send')}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  )
}
