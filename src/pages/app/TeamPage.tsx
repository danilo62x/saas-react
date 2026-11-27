import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ColumnDef } from '@tanstack/react-table'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useTeamStore } from '@/stores/team'
import { useUiStore } from '@/stores/ui'
import { type Member, type MemberRole } from '@/data/mock'
import { formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import DataTable from '@/components/ui/DataTable'
import ModalBase from '@/components/ui/ModalBase'
import Badge from '@/components/ui/Badge'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'

const ROLES: MemberRole[] = ['admin', 'member', 'viewer']

export default function TeamPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('team.title'))
  const members = useTeamStore((s) => s.members)
  const invite = useTeamStore((s) => s.invite)
  const setRole = useTeamStore((s) => s.setRole)
  const remove = useTeamStore((s) => s.remove)
  const notify = useUiStore((s) => s.notifySuccess)

  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [role, setInviteRole] = useState<MemberRole>('member')

  const sendInvite = () => {
    if (!email.trim()) return
    invite(email.trim(), role)
    notify(t('team.invited', { email: email.trim() }))
    setEmail('')
    setInviteRole('member')
    setOpen(false)
  }

  const columns = useMemo<ColumnDef<Member>[]>(
    () => [
      {
        accessorKey: 'name',
        header: t('team.columns.member'),
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <Avatar name={row.original.name} size="sm" />
            <div>
              <p className="font-medium text-heading">{row.original.name}</p>
              <p className="text-xs text-muted">{row.original.email}</p>
            </div>
          </div>
        ),
      },
      {
        accessorKey: 'role',
        header: t('team.columns.role'),
        cell: ({ row }) => (
          <select
            value={row.original.role}
            onChange={(e) => setRole(row.original.id, e.target.value as MemberRole)}
            className="focus-ring rounded-lg border border-themed bg-transparent px-2.5 py-1.5 text-sm text-body"
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {t(`team.roles.${r}`)}
              </option>
            ))}
          </select>
        ),
      },
      {
        accessorKey: 'status',
        header: t('team.columns.status'),
        cell: ({ row }) => (
          <Badge color={row.original.status === 'active' ? 'success' : 'warning'} dot>
            {t(`team.statuses.${row.original.status}`)}
          </Badge>
        ),
      },
      {
        accessorKey: 'joinedAt',
        header: t('team.columns.joined'),
        cell: ({ getValue }) => <span className="text-muted">{formatDate(getValue<string>(), i18n.language)}</span>,
      },
      {
        id: 'actions',
        header: t('team.columns.actions'),
        enableSorting: false,
        cell: ({ row }) => (
          <button
            type="button"
            onClick={() => {
              remove(row.original.id)
              notify(t('team.removed'))
            }}
            className="text-gray-400 transition hover:text-error-500"
            aria-label={t('common.delete')}
          >
            <IconBase name="trash" size={18} />
          </button>
        ),
      },
    ],
    [t, i18n.language, setRole, remove, notify]
  )

  return (
    <>
      <PageHeader
        title={t('team.title')}
        subtitle={t('team.subtitle')}
        crumbs={[{ label: t('appNav.dashboard'), href: '/app' }, { label: t('team.title') }]}
        action={
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            <IconBase name="plus" size={16} />
            {t('team.invite')}
          </button>
        }
      />

      <DataTable columns={columns} data={members} pageSize={10} />

      <ModalBase
        open={open}
        onClose={() => setOpen(false)}
        title={t('team.inviteModalTitle')}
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
              onClick={sendInvite}
              className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
            >
              {t('team.sendInvite')}
            </button>
          </>
        )}
      >
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-heading">{t('team.columns.member')}</label>
            <input
              autoFocus
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('team.emailPlaceholder')}
              className="focus-ring h-11 w-full rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body placeholder:text-muted"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-heading">{t('team.columns.role')}</label>
            <select
              value={role}
              onChange={(e) => setInviteRole(e.target.value as MemberRole)}
              className="focus-ring h-11 w-full rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body"
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {t(`team.roles.${r}`)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </ModalBase>
    </>
  )
}
