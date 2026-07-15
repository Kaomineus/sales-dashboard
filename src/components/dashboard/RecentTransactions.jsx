import { formatRupiah, formatDate, timeAgo } from '../../lib/utils'
import { Eye } from 'lucide-react'
import { cn } from '../../lib/utils'

const statusConfig = {
  paid: { label: 'Lunas', variant: 'badge-success' },
  pending: { label: 'Menunggu', variant: 'badge-warning' },
  cancelled: { label: 'Dibatalkan', variant: 'badge-danger' },
  refunded: { label: 'Refund', variant: 'badge-neutral' },
}

export default function RecentTransactions({ orders, limit = 8 }) {
  const recentOrders = orders.slice(0, limit)

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-heading-md text-slate-900 dark:text-white">Transaksi Terbaru</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{orders.length} total transaksi</p>
        </div>
        <button className="btn-ghost text-sm">
          <Eye className="h-4 w-4" />
          Lihat Semua
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="text-left py-3 px-2 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Invoice</th>
              <th className="text-left py-3 px-2 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Pelanggan</th>
              <th className="hidden md:table-cell text-left py-3 px-2 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Tanggal</th>
              <th className="text-right py-3 px-2 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total</th>
              <th className="text-center py-3 px-2 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => {
              const status = statusConfig[order.status] || statusConfig.pending
              return (
                <tr
                  key={order.id}
                  className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors duration-100"
                >
                  <td className="py-3 px-2 font-medium text-slate-900 dark:text-white">{order.id}</td>
                  <td className="py-3 px-2 text-slate-600 dark:text-slate-300">
                    <div>
                      {order.customer}
                      <span className="block text-xs text-slate-400">{timeAgo(order.date)}</span>
                    </div>
                  </td>
                  <td className="hidden md:table-cell py-3 px-2 text-slate-500 dark:text-slate-400">
                    {formatDate(order.date)}
                  </td>
                  <td className="py-3 px-2 text-right tabular-nums font-medium text-slate-900 dark:text-white">
                    {formatRupiah(order.total)}
                  </td>
                  <td className="py-3 px-2 text-center">
                    <span className={cn(status.variant, 'text-xs')}>
                      {status.label}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
