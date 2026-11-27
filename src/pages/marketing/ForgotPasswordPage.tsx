import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useUiStore } from '@/stores/ui'
import { TextField } from '@/components/ui/FormikField'
import AuthShell from './AuthShell'

export default function ForgotPasswordPage() {
  const { t } = useTranslation()
  usePageTitle(t('auth.forgotTitle'))
  const notify = useUiStore((s) => s.notifySuccess)

  const schema = Yup.object({
    email: Yup.string().email(t('auth.errors.email')).required(t('auth.errors.email')),
  })

  return (
    <AuthShell
      title={t('auth.forgotTitle')}
      subtitle={t('auth.forgotSubtitle')}
      footer={
        <Link to="/login" className="font-medium text-brand-500 hover:text-brand-600">
          {t('auth.backToLogin')}
        </Link>
      }
    >
      <Formik
        initialValues={{ email: '' }}
        validationSchema={schema}
        onSubmit={(_, { setSubmitting, resetForm }) => {
          setTimeout(() => {
            notify(t('auth.forgotSuccess'))
            resetForm()
            setSubmitting(false)
          }, 600)
        }}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-5">
            <TextField name="email" type="email" label={t('auth.email')} placeholder="seu@email.com" />
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-11 w-full items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 focus-ring disabled:opacity-60"
            >
              {isSubmitting ? t('auth.sending') : t('auth.forgotCta')}
            </button>
          </Form>
        )}
      </Formik>
    </AuthShell>
  )
}
