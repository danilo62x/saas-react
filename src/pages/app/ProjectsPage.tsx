import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useProjectsStore } from '@/stores/projects'
import { useUiStore } from '@/stores/ui'
import { formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import ModalBase from '@/components/ui/ModalBase'
import Badge from '@/components/ui/Badge'
import EmptyState from '@/components/ui/EmptyState'
import IconBase from '@/components/ui/IconBase'

const STATUS_COLOR = { active: 'success', paused: 'warning', archived: 'gray' } as const

export default function ProjectsPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('projects.title'))
  const projects = useProjectsStore((s) => s.projects)
  const addProject = useProjectsStore((s) => s.addProject)
  const removeProject = useProjectsStore((s) => s.removeProject)
  const notify = useUiStore((s) => s.notifySuccess)

  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')

  const create = () => {
    if (!name.trim()) return
    addProject(name.trim())
    notify(t('projects.created'))
    setName('')
    setOpen(false)
  }

  return (
    <>
      <PageHeader
        title={t('projects.title')}
        subtitle={t('projects.subtitle')}
        crumbs={[{ label: t('appNav.dashboard'), href: '/app' }, { label: t('projects.title') }]}
        action={
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            <IconBase name="plus" size={16} />
            {t('projects.new')}
          </button>
        }
      />

      {projects.length === 0 ? (
        <EmptyState
          icon="folder"
          title={t('projects.empty')}
          description={t('projects.emptyDesc')}
          action={
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
            >
              <IconBase name="plus" size={16} />
              {t('projects.new')}
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div key={p.id} className="surface-card group rounded-2xl border p-5">
              <div className="flex items-start justify-between">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: p.color }}
                >
                  <IconBase name="folder" size={20} />
                </span>
                <button
                  type="button"
                  onClick={() => {
                    removeProject(p.id)
                    notify(t('projects.removed'))
                  }}
                  className="text-gray-400 opacity-0 transition hover:text-error-500 group-hover:opacity-100"
                  aria-label={t('common.delete')}
                >
                  <IconBase name="trash" size={18} />
                </button>
              </div>
              <h3 className="mt-4 text-base font-semibold text-heading">{p.name}</h3>
              <div className="mt-2">
                <Badge color={STATUS_COLOR[p.status]} dot>
                  {t(`projects.statuses.${p.status}`)}
                </Badge>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-muted">
                  <span>{p.progress}%</span>
                  <span>{t('projects.members', { count: p.members })}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div className="h-full rounded-full bg-brand-500" style={{ width: `${p.progress}%` }} />
                </div>
              </div>

              <p className="mt-4 text-xs text-muted">
                {t('projects.updated')}: {formatDate(p.updatedAt, i18n.language)}
              </p>
            </div>
          ))}
        </div>
      )}

      <ModalBase
        open={open}
        onClose={() => setOpen(false)}
        title={t('projects.newModalTitle')}
        footer={(close) => (
          <>
            <button
              type="button"
              onClick={close}
              className="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              {t('common.cancel')}
            </button>
            <button
              type="button"
              onClick={create}
              className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
            >
              {t('projects.create')}
            </button>
          </>
        )}
      >
        <label className="mb-2 block text-sm font-medium text-heading">{t('projects.namePlaceholder')}</label>
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && create()}
          placeholder={t('projects.namePlaceholder')}
          className="focus-ring h-11 w-full rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body placeholder:text-muted"
        />
      </ModalBase>
    </>
  )
}
