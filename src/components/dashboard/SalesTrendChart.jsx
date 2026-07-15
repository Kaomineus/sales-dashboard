import { useState } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart,
} from 'recharts'
import { cn } from '../../lib/utils'
import { formatRupiah, formatCompact } from '../../lib/utils'

const periodOptions = [
  { label: '7 Hari', value: 7 },
  { label: '30 Hari', value: 30 },
  { label: '90 Hari', value: 90 },
]

export default function SalesTrendChart({ data }) {
  const [period, setPeriod] = useState(30)
  const [activeTab, setActiveTab] = useState('sales')

  const filtered = data.slice(-period)

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload) return null
    return (
      <div className="rounded-xl bg-white dark:bg-slate-800 shadow-lg border border-slate-200 dark:border-slate-700 p-3">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} className="text-sm font-semibold text-slate-900 dark:text-white">
            {entry.name === 'sales' ? formatRupiah(entry.value) : `${entry.value} order`}
          </p>
        ))}
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-heading-md text-slate-900 dark:text-white">Tren Penjualan</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Pergerakan omzet harian</p>
        </div>
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
          {periodOptions.map(opt => (
            <button
              key={opt.value}
              onClick={() => setPeriod(opt.value)}
              className={cn(
                'px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150',
                period === opt.value
                  ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab toggle */}
      <div className="flex gap-4 mb-4">
        {['sales', 'orders'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'text-sm font-medium pb-2 border-b-2 transition-colors duration-150',
              activeTab === tab
                ? 'text-primary dark:text-primary-dark border-primary dark:border-primary-dark'
                : 'text-slate-400 border-transparent hover:text-slate-600 dark:hover:text-slate-300'
            )}
          >
            {tab === 'sales' ? 'Omzet' : 'Jumlah Order'}
          </button>
        ))}
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filtered}>
            <defs>
              <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" className="dark:opacity-20" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12, fill: '#94A3B8' }}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#94A3B8' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => activeTab === 'sales' ? formatCompact(v) : v}
              width={60}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey={activeTab === 'sales' ? 'sales' : 'orders'}
              stroke="#2563EB"
              strokeWidth={2}
              fill="url(#salesGradient)"
              dot={false}
              activeDot={{ r: 4, fill: '#2563EB', strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
