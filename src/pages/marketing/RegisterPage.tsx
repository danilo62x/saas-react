import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { TextField, CheckboxField } from '@/components/ui/FormikField'
import AuthShell from './AuthShell'

export default function RegisterPage() {
  const { t } = useTranslation()
  usePageTitle(t('auth.registerTitle'))
  const register = useAuthStore((s) => s.register)
  const notify = useUiStore((s) => s.notifySuccess)
  const navigate = useNavigate()

  const schema = Yup.object({
    name: Yup.string().required(t('auth.errors.name')),
    email: Yup.string().email(t('auth.errors.email')).required(t('auth.errors.email')),
    password: Yup.string().min(6, t('auth.errors.password')).required(t('auth.errors.password')),
    confirm: Yup.string()
      .oneOf([Yup.ref('password')], t('auth.errors.confirm'))
      .required(t('auth.errors.confirm')),
    agree: Yup.boolean().oneOf([true], t('auth.errors.agree')),
  })

  return (
    <AuthShell
      title={t('auth.registerTitle')}
      subtitle={t('auth.registerSubtitle')}
      footer={
        <>
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="font-medium text-brand-500 hover:text-brand-600">
            {t('auth.loginCta')}
          </Link>
        </>
      }
    >
      <Formik
        initialValues={{ name: '', email: '', password: '', confirm: '', agree: false }}
        validationSchema={schema}
        onSubmit={async (values, { setSubmitting }) => {
          const ok = await register(values.name, values.email, values.password)
          setSubmitting(false)
          if (ok) {
            notify(t('auth.registerSuccess'))
            navigate('/onboarding')
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-5">
            <TextField name="name" label={t('auth.name')} placeholder="Ana Martins" />
            <TextField name="email" type="email" label={t('auth.email')} placeholder="seu@email.com" />
            <TextField name="password" type="password" label={t('auth.password')} placeholder="••••••••" />
            <TextField name="confirm" type="password" label={t('auth.confirmPassword')} placeholder="••••••••" />
            <CheckboxField name="agree" label={t('auth.agree')} />
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-11 w-full items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 focus-ring disabled:opacity-60"
            >
              {isSubmitting ? t('auth.registering') : t('auth.registerCta')}
            </button>
          </Form>
        )}
      </Formik>
    </AuthShell>
  )
}
