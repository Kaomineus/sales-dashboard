import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import { formatRupiah } from '../../lib/utils'

const chartColors = ['#2563EB', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899']

export default function TopProductsChart({ data }) {
  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload) return null
    const item = data.find(d => d.name === label)
    return (
      <div className="rounded-xl bg-white dark:bg-slate-800 shadow-lg border border-slate-200 dark:border-slate-700 p-3">
        <p className="text-sm font-medium text-slate-900 dark:text-white mb-1">{label}</p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {formatRupiah(payload[0]?.value || 0)}
        </p>
        <p className="text-xs text-slate-400">
          {item?.totalQuantity} terjual · {item?.orders} transaksi
        </p>
      </div>
    )
  }

  return (
    <div className="card">
      <h3 className="text-heading-md text-slate-900 dark:text-white mb-1">Produk Terlaris</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Top 5 produk berdasarkan omzet</p>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ left: 0, right: 0, top: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#E2E8F0"
              className="dark:opacity-20"
              horizontal={false}
            />
            <XAxis
              type="number"
              tick={{ fontSize: 12, fill: '#94A3B8' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => formatRupiah(v)}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 12, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              width={140}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F1F5F9', className: 'dark:opacity-20' }} />
            <Bar dataKey="totalSales" radius={[0, 6, 6, 0]} barSize={20}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
