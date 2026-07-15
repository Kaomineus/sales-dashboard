import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
} from 'recharts'
import { formatRupiah } from '../../lib/utils'

const colors = ['#2563EB', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899']

export default function ChannelDonutChart({ data }) {
  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload) return null
    return (
      <div className="rounded-xl bg-white dark:bg-slate-800 shadow-lg border border-slate-200 dark:border-slate-700 p-3">
        <p className="text-sm font-medium text-slate-900 dark:text-white capitalize mb-1">
          {payload[0]?.name}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {formatRupiah(payload[0]?.value || 0)}
        </p>
      </div>
    )
  }

  const total = data.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="card">
      <h3 className="text-heading-md text-slate-900 dark:text-white mb-1">Saluran Penjualan</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Omzet berdasarkan channel</p>

      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-center gap-4 mt-2">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: colors[index % colors.length] }}
            />
            <span className="text-xs text-slate-600 dark:text-slate-300 capitalize">
              {item.name === 'online' ? 'Online' : item.name === 'offline' ? 'Offline' : 'Marketplace'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
