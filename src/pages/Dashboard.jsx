import { DollarSign, ShoppingCart, TrendingUp, Users } from 'lucide-react'
import SummaryCard from '../components/dashboard/SummaryCard'
import SalesTrendChart from '../components/dashboard/SalesTrendChart'
import TopProductsChart from '../components/dashboard/TopProductsChart'
import ChannelDonutChart from '../components/dashboard/ChannelDonutChart'
import RecentTransactions from '../components/dashboard/RecentTransactions'
import { useDashboardSummary, useSalesTrend, useTopProducts, useOrders } from '../hooks/useDashboardData'
import { formatRupiah, formatPercentage } from '../lib/utils'

export default function Dashboard() {
  const summary = useDashboardSummary()
  const salesTrend = useSalesTrend()
  const topProducts = useTopProducts()
  const orders = useOrders()

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-display text-slate-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Ringkasan penjualan 30 hari terakhir
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <SummaryCard
          title="Total Omzet"
          value={formatRupiah(summary.totalOmzet)}
          change={formatPercentage(summary.growth)}
          changeLabel="vs periode lalu"
          icon={DollarSign}
          variant="default"
          trend={summary.growth >= 0 ? 'up' : 'down'}
        />
        <SummaryCard
          title="Total Order"
          value={summary.totalOrders.toString()}
          change="+12.5%"
          changeLabel="vs periode lalu"
          icon={ShoppingCart}
          variant="success"
          trend="up"
        />
        <SummaryCard
          title="Rata-rata Order (AOV)"
          value={formatRupiah(summary.aov)}
          change="+5.2%"
          changeLabel="vs periode lalu"
          icon={TrendingUp}
          variant="warning"
          trend="up"
        />
        <SummaryCard
          title="Omzet Minggu Ini"
          value={formatRupiah(summary.weekOmzet)}
          icon={Users}
          variant="default"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Trend - spans 2 cols */}
        <div className="lg:col-span-2">
          <SalesTrendChart data={salesTrend} />
        </div>

        {/* Donut Chart */}
        <div className="space-y-6">
          <ChannelDonutChart data={summary.channelSales} />
        </div>
      </div>

      {/* Top Products + Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopProductsChart data={topProducts} />
        <RecentTransactions orders={orders} />
      </div>
    </div>
  )
}
