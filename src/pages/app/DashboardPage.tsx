import { useTranslation } from 'react-i18next'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useSubscriptionStore } from '@/stores/subscription'
import { useProjectsStore } from '@/stores/projects'
import { useTeamStore } from '@/stores/team'
import {
  KPIS,
  REVENUE_SERIES,
  SIGNUPS_SERIES,
  PLAN_DISTRIBUTION,
  ACTIVITY,
  getPlan,
} from '@/data/mock'
import { formatCurrency, formatCompact, fromNow } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import StatsCard from '@/components/ui/StatsCard'
import ApexChart from '@/components/ui/ApexChart'
import IconBase from '@/components/ui/IconBase'

function UsageBar({ label, used, limit }: { label: string; used: number; limit: number }) {
  const unlimited = limit === -1
  const pct = unlimited ? 8 : Math.min(100, Math.round((used / limit) * 100))
  const danger = !unlimited && pct >= 80
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-body">{label}</span>
        <span className="text-muted">
          {used} / {unlimited ? '∞' : limit}
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
        <div
          className={`h-full rounded-full ${danger ? 'bg-warning-500' : 'bg-brand-500'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('dashboard.title'))
  const user = useAuthStore((s) => s.user)
  const planId = useSubscriptionStore((s) => s.planId)
  const plan = getPlan(planId)
  const projects = useProjectsStore((s) => s.projects)
  const members = useTeamStore((s) => s.members)
  const lang = i18n.language

  const revenueOptions: ApexOptions = {
    chart: { stacked: false },
    xaxis: { categories: REVENUE_SERIES.categories },
    yaxis: { labels: { formatter: (v) => formatCompact(v, lang) } },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
    legend: { show: true, position: 'top' },
    colors: ['#465fff', '#12b76a'],
  }

  const signupsOptions: ApexOptions = {
    chart: { type: 'bar' },
    plotOptions: { bar: { columnWidth: '45%', borderRadius: 4 } },
    xaxis: { categories: SIGNUPS_SERIES.categories },
    colors: ['#465fff'],
  }

  const donutOptions: ApexOptions = {
    labels: PLAN_DISTRIBUTION.labels,
    legend: { position: 'bottom' },
    colors: ['#98a2b3', '#465fff', '#12b76a', '#f79009'],
    plotOptions: { pie: { donut: { size: '68%' } } },
  }

  return (
    <>
      <PageHeader title={t('dashboard.title')} subtitle={t('dashboard.welcome', { name: user?.name ?? '' })} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title={t('dashboard.kpis.mrr')} value={formatCurrency(KPIS.mrr, lang)} icon="dollar" accent="brand" trend="up" trendValue={`${KPIS.mrrTrend}%`} />
        <StatsCard title={t('dashboard.kpis.activeUsers')} value={formatCompact(KPIS.activeUsers, lang)} icon="users" accent="success" trend="up" trendValue={`${KPIS.activeUsersTrend}%`} />
        <StatsCard title={t('dashboard.kpis.churn')} value={`${KPIS.churn}%`} icon="trending-down" accent="warning" trend="down" trendValue={`${Math.abs(KPIS.churnTrend)}%`} />
        <StatsCard title={t('dashboard.kpis.conversion')} value={`${KPIS.conversion}%`} icon="activity" accent="info" trend="up" trendValue={`${KPIS.conversionTrend}%`} />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="surface-card rounded-2xl border p-5 xl:col-span-2">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.revenueTitle')}</h3>
          <div className="mt-4">
            <ApexChart
              type="area"
              height={300}
              series={[
                { name: t('dashboard.revenueLegend.revenue'), data: REVENUE_SERIES.revenue },
                { name: t('dashboard.revenueLegend.expenses'), data: REVENUE_SERIES.expenses },
              ]}
              options={revenueOptions}
            />
          </div>
        </div>

        <div className="surface-card rounded-2xl border p-5">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.distributionTitle')}</h3>
          <div className="mt-4">
            <ApexChart type="donut" height={300} series={PLAN_DISTRIBUTION.data} options={donutOptions} />
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="surface-card rounded-2xl border p-5 xl:col-span-2">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.signupsTitle')}</h3>
          <div className="mt-4">
            <ApexChart type="bar" height={280} series={[{ name: t('dashboard.signupsTitle'), data: SIGNUPS_SERIES.data }]} options={signupsOptions} />
          </div>
        </div>

        <div className="surface-card rounded-2xl border p-5">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.usageTitle')}</h3>
          <div className="mt-5 space-y-5">
            <UsageBar label={t('dashboard.usage.projects')} used={projects.length} limit={plan.limits.projects} />
            <UsageBar label={t('dashboard.usage.members')} used={members.length} limit={plan.limits.members} />
            <UsageBar label={t('dashboard.usage.storage')} used={Math.round((plan.limits.storageGb === -1 ? 120 : plan.limits.storageGb * 0.42))} limit={plan.limits.storageGb} />
            <UsageBar label={t('dashboard.usage.api')} used={plan.limits.apiCallsK === -1 ? 340 : Math.round(plan.limits.apiCallsK * 0.63)} limit={plan.limits.apiCallsK} />
          </div>
        </div>
      </div>

      <div className="mt-5 surface-card rounded-2xl border p-5">
        <h3 className="text-base font-semibold text-heading">{t('dashboard.activityTitle')}</h3>
        <ul className="mt-4 divide-y divide-themed">
          {ACTIVITY.map((a) => (
            <li key={a.id} className="flex items-center gap-3 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase name={a.icon} size={16} />
              </span>
              <p className="flex-1 text-sm text-body">{t(`dashboard.activity.${a.typeKey}`, { name: a.name })}</p>
              <span className="text-xs text-muted">{fromNow(a.time, lang)}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
