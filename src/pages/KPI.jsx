import { useState } from 'react'
import {
  Target, TrendingUp, DollarSign, ShoppingCart,
  AlertTriangle, Trophy, ArrowRight,
} from 'lucide-react'
import { cn, formatRupiah, formatCompact } from '../lib/utils'
import { useDashboardSummary, useOrders } from '../hooks/useDashboardData'

const kpiTargets = [
  {
    id: 'omzet',
    label: 'Target Omzet Bulanan',
    target: 150_000_000,
    icon: DollarSign,
    color: 'text-primary dark:text-primary-dark',
    bgColor: 'bg-primary-soft dark:bg-primary-dark-soft',
  },
  {
    id: 'orders',
    label: 'Target Order Bulanan',
    target: 250,
    icon: ShoppingCart,
    color: 'text-success dark:text-success-dark',
    bgColor: 'bg-success-soft dark:bg-success-dark-soft',
  },
  {
    id: 'aov',
    label: 'Target AOV',
    target: 750_000,
    icon: TrendingUp,
    color: 'text-warning dark:text-warning-dark',
    bgColor: 'bg-warning-soft dark:bg-warning-dark-soft',
  },
  {
    id: 'growth',
    label: 'Target Growth',
    target: 20,
    suffix: '%',
    icon: Trophy,
    color: 'text-violet-600 dark:text-violet-400',
    bgColor: 'bg-violet-100 dark:bg-violet-900/30',
  },
]

export default function KPI() {
  const summary = useDashboardSummary()
  const [period, setPeriod] = useState('monthly')

  // Simulated KPI progress (in real app, this calculates from actual data)
  const kpiProgress = [
    {
      ...kpiTargets[0],
      current: summary.totalOmzet,
      progress: Math.min((summary.totalOmzet / kpiTargets[0].target) * 100, 100),
    },
    {
      ...kpiTargets[1],
      current: summary.totalOrders,
      progress: Math.min((summary.totalOrders / kpiTargets[1].target) * 100, 100),
    },
    {
      ...kpiTargets[2],
      current: summary.aov,
      progress: Math.min((summary.aov / kpiTargets[2].target) * 100, 100),
    },
    {
      ...kpiTargets[3],
      current: summary.growth,
      progress: Math.min((summary.growth / kpiTargets[3].target) * 100, 100),
      suffix: '%',
    },
  ]

  const formatValue = (value, suffix) => {
    if (value >= 1000000) return formatCompact(value)
    if (suffix === '%') return `${value.toFixed(1)}%`
    return value.toLocaleString('id-ID')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display text-slate-900 dark:text-white">KPI Tracker</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Pantau target vs realisasi penjualan
        </p>
      </div>

      {/* Period toggle */}
      <div className="card !py-3 !px-4">
        <div className="flex items-center gap-2">
          {['monthly', 'quarterly', 'yearly'].map(opt => (
            <button
              key={opt}
              onClick={() => setPeriod(opt)}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-lg transition-all duration-150',
                period === opt
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              )}
            >
              {opt === 'monthly' ? 'Bulanan' : opt === 'quarterly' ? 'Kuartalan' : 'Tahunan'}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {kpiProgress.map((kpi) => {
          const isMet = kpi.progress >= 100
          return (
            <div key={kpi.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={cn('rounded-xl p-3', kpi.bgColor)}>
                    <kpi.icon className={cn('h-5 w-5', kpi.color)} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{kpi.label}</p>
                    <p className="text-xs text-slate-400">{period === 'monthly' ? 'Bulan Ini' : period === 'quarterly' ? 'Kuartal Ini' : 'Tahun Ini'}</p>
                  </div>
                </div>
                {isMet && (
                  <span className="badge-success text-xs">
                    <Trophy className="h-3 w-3 mr-1" />
                    Tercapai
                  </span>
                )}
              </div>

              {/* Progress bar */}
              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 dark:text-slate-400">Progress</span>
                  <span className="font-semibold text-slate-900 dark:text-white tabular-nums">
                    {kpi.progress.toFixed(0)}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all duration-700 ease-out',
                      isMet ? 'bg-success' : kpi.progress >= 75 ? 'bg-primary' : kpi.progress >= 50 ? 'bg-warning' : 'bg-danger'
                    )}
                    style={{ width: `${Math.min(kpi.progress, 100)}%` }}
                  />
                </div>
              </div>

              {/* Target vs Realisasi */}
              <div className="flex items-center justify-between text-sm mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Realisasi</p>
                  <p className="font-semibold text-slate-900 dark:text-white tabular-nums">
                    {formatValue(kpi.current, kpi.suffix)}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-300 dark:text-slate-600" />
                <div className="text-right">
                  <p className="text-xs text-slate-400 mb-0.5">Target</p>
                  <p className="font-semibold text-slate-900 dark:text-white tabular-nums">
                    {formatValue(kpi.target, kpi.suffix)}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Alert Section */}
      {kpiProgress.filter(k => k.progress < 75).length > 0 && (
        <div className="card border-l-4 border-l-warning !py-4 !px-5">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Perhatian!</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {kpiProgress.filter(k => k.progress < 75).map(k => k.label).join(', ')} masih di bawah 75%. Perlu strategi akselerasi.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
