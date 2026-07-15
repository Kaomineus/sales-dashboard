import { useState, useMemo } from 'react'
import {
  Search, Download, ArrowUpDown,
} from 'lucide-react'
import { formatRupiah, formatDate, timeAgo, cn } from '../lib/utils'
import { useOrders } from '../hooks/useDashboardData'

const statusConfig = {
  paid: { label: 'Lunas', variant: 'badge-success' },
  pending: { label: 'Menunggu', variant: 'badge-warning' },
  cancelled: { label: 'Dibatalkan', variant: 'badge-danger' },
  refunded: { label: 'Refund', variant: 'badge-neutral' },
}

export default function Transactions() {
  const allOrders = useOrders()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [channelFilter, setChannelFilter] = useState('all')
  const [sortField, setSortField] = useState('date')
  const [sortDir, setSortDir] = useState('desc')
  const [page, setPage] = useState(1)
  const perPage = 15

  const filtered = useMemo(() => {
    let result = [...allOrders]

    // Search
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        o => o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q)
      )
    }

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter(o => o.status === statusFilter)
    }

    // Channel filter
    if (channelFilter !== 'all') {
      result = result.filter(o => o.channel === channelFilter)
    }

    // Sort
    result.sort((a, b) => {
      let cmp = 0
      if (sortField === 'date') cmp = new Date(a.date) - new Date(b.date)
      else if (sortField === 'total') cmp = a.total - b.total
      else if (sortField === 'customer') cmp = a.customer.localeCompare(b.customer)
      return sortDir === 'desc' ? -cmp : cmp
    })

    return result
  }, [allOrders, search, statusFilter, channelFilter, sortField, sortDir])

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('desc')
    }
  }

  const SortHeader = ({ field, children }) => (
    <th
      className="text-left py-3 px-3 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:text-slate-700 dark:hover:text-slate-200 select-none"
      onClick={() => toggleSort(field)}
    >
      <div className="flex items-center gap-1">
        {children}
        <ArrowUpDown className={cn(
          'h-3 w-3 transition-opacity',
          sortField === field ? 'opacity-100' : 'opacity-30'
        )} />
      </div>
    </th>
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display text-slate-900 dark:text-white">Transaksi</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Kelola dan pantau semua transaksi penjualan
        </p>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari invoice atau pelanggan..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              className="input pl-9"
            />
          </div>

          {/* Status filter */}
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1) }}
            className="input w-auto min-w-[140px]"
          >
            <option value="all">Semua Status</option>
            <option value="paid">Lunas</option>
            <option value="pending">Menunggu</option>
            <option value="cancelled">Dibatalkan</option>
            <option value="refunded">Refund</option>
          </select>

          {/* Channel filter */}
          <select
            value={channelFilter}
            onChange={(e) => { setChannelFilter(e.target.value); setPage(1) }}
            className="input w-auto min-w-[140px]"
          >
            <option value="all">Semua Channel</option>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
            <option value="marketplace">Marketplace</option>
          </select>

          {/* Export */}
          <button className="btn-secondary">
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                <SortHeader field="date">Tanggal</SortHeader>
                <SortHeader field="customer">Pelanggan</SortHeader>
                <th className="text-left py-3 px-3 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Channel</th>
                <SortHeader field="total">Total</SortHeader>
                <th className="text-center py-3 px-3 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th className="text-left py-3 px-3 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Invoice</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((order) => {
                const status = statusConfig[order.status] || statusConfig.pending
                return (
                  <tr
                    key={order.id}
                    className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors duration-100"
                  >
                    <td className="py-3 px-3 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {formatDate(order.date)}
                      <span className="block text-xs text-slate-400">{timeAgo(order.date)}</span>
                    </td>
                    <td className="py-3 px-3 font-medium text-slate-900 dark:text-white">{order.customer}</td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300 capitalize">{order.channel}</td>
                    <td className="py-3 px-3 tabular-nums font-medium text-slate-900 dark:text-white">{formatRupiah(order.total)}</td>
                    <td className="py-3 px-3 text-center"><span className={status.variant}>{status.label}</span></td>
                    <td className="py-3 px-3 text-slate-500 dark:text-slate-400 font-mono text-xs">{order.id}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 dark:border-slate-700">
            <p className="text-sm text-slate-500">
              Menampilkan {(page - 1) * perPage + 1}-{Math.min(page * perPage, filtered.length)} dari {filtered.length}
            </p>
            <div className="flex gap-1">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-ghost disabled:opacity-30"
              >
                Sebelumnya
              </button>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="btn-ghost disabled:opacity-30"
              >
                Selanjutnya
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
