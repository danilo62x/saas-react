import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { API_KEYS, INTEGRATIONS, type ApiKey, type Integration } from '@/data/mock'
import { formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import Tabs from '@/components/ui/Tabs'
import SwitchToggle from '@/components/ui/SwitchToggle'
import IconBase from '@/components/ui/IconBase'

function ProfileTab() {
  const { t } = useTranslation()
  const user = useAuthStore((s) => s.user)
  const updateProfile = useAuthStore((s) => s.updateProfile)
  const notify = useUiStore((s) => s.notifySuccess)
  const [name, setName] = useState(user?.name ?? '')
  const [company, setCompany] = useState(user?.company ?? '')
  const [role, setRole] = useState(user?.role ?? '')

  return (
    <div className="max-w-2xl space-y-5">
      <h3 className="text-base font-semibold text-heading">{t('settings.profile.title')}</h3>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('settings.profile.name')} value={name} onChange={setName} />
        <Field label={t('settings.profile.email')} value={user?.email ?? ''} onChange={() => {}} disabled />
        <Field label={t('settings.profile.company')} value={company} onChange={setCompany} />
        <Field label={t('settings.profile.role')} value={role} onChange={setRole} />
      </div>
      <button
        type="button"
        onClick={() => {
          updateProfile({ name, company, role })
          notify(t('settings.profile.saved'))
        }}
        className="flex h-11 items-center rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600"
      >
        {t('settings.profile.save')}
      </button>
    </div>
  )
}

function AccountTab() {
  const { t } = useTranslation()
  const notify = useUiStore((s) => s.notifySuccess)
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')

  return (
    <div className="max-w-2xl space-y-8">
      <div className="space-y-5">
        <h3 className="text-base font-semibold text-heading">{t('settings.account.title')}</h3>
        <Field label={t('settings.account.current')} value={current} onChange={setCurrent} type="password" />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={t('settings.account.new')} value={next} onChange={setNext} type="password" />
          <Field label={t('settings.account.confirm')} value={confirm} onChange={setConfirm} type="password" />
        </div>
        <button
          type="button"
          onClick={() => {
            notify(t('settings.account.updated'))
            setCurrent('')
            setNext('')
            setConfirm('')
          }}
          className="flex h-11 items-center rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600"
        >
          {t('settings.account.update')}
        </button>
      </div>

      <div className="rounded-2xl border border-error-200 p-5 dark:border-error-500/30">
        <h4 className="text-sm font-semibold text-error-600 dark:text-error-500">{t('settings.account.dangerTitle')}</h4>
        <p className="mt-1 text-sm text-muted">{t('settings.account.dangerDesc')}</p>
        <button
          type="button"
          className="mt-4 flex h-10 items-center rounded-lg border border-error-300 px-4 text-sm font-medium text-error-600 hover:bg-error-50 dark:border-error-500/40 dark:hover:bg-error-500/10"
        >
          {t('settings.account.deleteAccount')}
        </button>
      </div>
    </div>
  )
}

function NotificationsTab() {
  const { t } = useTranslation()
  const notify = useUiStore((s) => s.notifySuccess)
  const [prefs, setPrefs] = useState({ email: true, push: false, product: true, billing: true })
  const items: { key: keyof typeof prefs }[] = [{ key: 'email' }, { key: 'push' }, { key: 'product' }, { key: 'billing' }]

  return (
    <div className="max-w-2xl space-y-5">
      <h3 className="text-base font-semibold text-heading">{t('settings.notifications.title')}</h3>
      <div className="divide-y divide-themed rounded-2xl border border-themed">
        {items.map(({ key }) => (
          <div key={key} className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="text-sm font-medium text-heading">{t(`settings.notifications.${key}`)}</p>
              <p className="text-xs text-muted">{t(`settings.notifications.${key}Desc`)}</p>
            </div>
            <SwitchToggle
              checked={prefs[key]}
              onChange={(v) => {
                setPrefs((p) => ({ ...p, [key]: v }))
                notify(t('settings.notifications.saved'))
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function ApiKeysTab() {
  const { t, i18n } = useTranslation()
  const notify = useUiStore((s) => s.notifySuccess)
  const [keys, setKeys] = useState<ApiKey[]>(API_KEYS)
  const [name, setName] = useState('')

  const generate = () => {
    const keyName = name.trim() || 'Untitled'
    const prefix = `sk_live_${Math.random().toString(36).slice(2, 6)}`
    setKeys((k) => [{ id: Date.now(), name: keyName, prefix, createdAt: new Date().toISOString().slice(0, 10), lastUsed: null }, ...k])
    setName('')
    notify(t('settings.apiKeys.generated'))
  }

  return (
    <div className="max-w-3xl space-y-5">
      <div>
        <h3 className="text-base font-semibold text-heading">{t('settings.apiKeys.title')}</h3>
        <p className="mt-1 text-sm text-muted">{t('settings.apiKeys.desc')}</p>
      </div>

      <div className="flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t('settings.apiKeys.namePlaceholder')}
          className="focus-ring h-11 flex-1 rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body placeholder:text-muted"
        />
        <button
          type="button"
          onClick={generate}
          className="flex h-11 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-600"
        >
          <IconBase name="plus" size={16} />
          {t('settings.apiKeys.generate')}
        </button>
      </div>

      <div className="divide-y divide-themed rounded-2xl border border-themed">
        {keys.map((k) => (
          <div key={k.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase name="key" size={16} />
              </span>
              <div>
                <p className="text-sm font-medium text-heading">{k.name}</p>
                <p className="font-mono text-xs text-muted">{k.prefix}••••••••</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-muted">
                {t('settings.apiKeys.lastUsed')}: {k.lastUsed ? formatDate(k.lastUsed, i18n.language) : t('settings.apiKeys.never')}
              </span>
              <button
                type="button"
                onClick={() => notify(t('settings.apiKeys.copied'))}
                className="text-gray-400 hover:text-brand-500"
                aria-label={t('settings.apiKeys.copy')}
              >
                <IconBase name="copy" size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setKeys((list) => list.filter((x) => x.id !== k.id))
                  notify(t('settings.apiKeys.revoked'))
                }}
                className="text-sm font-medium text-error-500 hover:text-error-600"
              >
                {t('settings.apiKeys.revoke')}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function IntegrationsTab() {
  const { t } = useTranslation()
  const notify = useUiStore((s) => s.notifySuccess)
  const [apps, setApps] = useState<Integration[]>(INTEGRATIONS)

  const toggle = (app: Integration) => {
    setApps((list) => list.map((a) => (a.id === app.id ? { ...a, connected: !a.connected } : a)))
    notify(app.connected ? t('settings.integrations.disconnectedMsg', { name: app.name }) : t('settings.integrations.connectedMsg', { name: app.name }))
  }

  return (
    <div className="max-w-3xl space-y-5">
      <div>
        <h3 className="text-base font-semibold text-heading">{t('settings.integrations.title')}</h3>
        <p className="mt-1 text-sm text-muted">{t('settings.integrations.desc')}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {apps.map((app) => (
          <div key={app.id} className="surface-card flex items-center justify-between gap-4 rounded-2xl border p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-body dark:bg-gray-800">
                <IconBase name={app.icon} size={20} />
              </span>
              <div>
                <p className="text-sm font-medium text-heading">{app.name}</p>
                <p className="text-xs text-muted">{t(`settings.integrations.apps.${app.descKey}`)}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => toggle(app)}
              className={`h-9 shrink-0 rounded-lg px-3 text-sm font-medium transition ${
                app.connected
                  ? 'border border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'
                  : 'bg-brand-500 text-white hover:bg-brand-600'
              }`}
            >
              {app.connected ? t('settings.integrations.disconnect') : t('settings.integrations.connect')}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  disabled = false,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  disabled?: boolean
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-heading">{label}</label>
      <input
        type={type}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="focus-ring h-11 w-full rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body disabled:opacity-50"
      />
    </div>
  )
}

export default function SettingsPage() {
  const { t } = useTranslation()
  usePageTitle(t('settings.title'))
  const [tab, setTab] = useState(0)

  return (
    <>
      <PageHeader
        title={t('settings.title')}
        subtitle={t('settings.subtitle')}
        crumbs={[{ label: t('appNav.dashboard'), href: '/app' }, { label: t('settings.title') }]}
      />
      <div className="surface-card rounded-2xl border p-5 md:p-6">
        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { label: t('settings.tabs.profile'), icon: 'user', content: <ProfileTab /> },
            { label: t('settings.tabs.account'), icon: 'lock', content: <AccountTab /> },
            { label: t('settings.tabs.notifications'), icon: 'bell', content: <NotificationsTab /> },
            { label: t('settings.tabs.apiKeys'), icon: 'key', content: <ApiKeysTab /> },
            { label: t('settings.tabs.integrations'), icon: 'layers', content: <IntegrationsTab /> },
          ]}
        />
      </div>
    </>
  )
}
