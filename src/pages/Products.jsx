import { useState, useMemo } from 'react'
import { Search, AlertTriangle, Package } from 'lucide-react'
import { useProducts, useOrders } from '../hooks/useDashboardData'
import { formatRupiah, cn } from '../lib/utils'

export default function Products() {
  const products = useProducts()
  const orders = useOrders()
  const [search, setSearch] = useState('')

  // Calculate product performance
  const productPerformance = useMemo(() => {
    const perfMap = {}
    orders.forEach(order => {
      order.items.forEach(item => {
        if (!perfMap[item.productName]) {
          perfMap[item.productName] = {
            name: item.productName,
            totalSales: 0,
            totalQuantity: 0,
            orders: new Set(),
          }
        }
        perfMap[item.productName].totalSales += item.subtotal
        perfMap[item.productName].totalQuantity += item.quantity
        perfMap[item.productName].orders.add(order.id)
      })
    })

    return products.map(p => ({
      ...p,
      totalSales: perfMap[p.name]?.totalSales || 0,
      totalQuantity: perfMap[p.name]?.totalQuantity || 0,
      orderCount: perfMap[p.name]?.orders?.size || 0,
      margin: ((p.price - p.cost) / p.price) * 100,
    }))
  }, [products, orders])

  const filtered = useMemo(() => {
    if (!search) return productPerformance
    const q = search.toLowerCase()
    return productPerformance.filter(
      p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
    )
  }, [productPerformance, search])

  const lowStock = productPerformance.filter(p => p.stock > 0 && p.stock <= 10)
  const outOfStock = productPerformance.filter(p => p.stock === 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display text-slate-900 dark:text-white">Produk</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Performa produk, stok, dan peringkat penjualan
        </p>
      </div>

      {/* Alerts */}
      {(lowStock.length > 0 || outOfStock.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {lowStock.length > 0 && (
            <div className="card border-l-4 border-l-warning !py-4 !px-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-warning-soft dark:bg-warning-dark-soft p-2 text-warning dark:text-warning-dark">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Stok Menipis</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{lowStock.length} produk hampir habis</p>
                </div>
              </div>
            </div>
          )}
          {outOfStock.length > 0 && (
            <div className="card border-l-4 border-l-danger !py-4 !px-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-danger-soft dark:bg-danger-dark-soft p-2 text-danger dark:text-danger-dark">
                  <Package className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Stok Habis</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{outOfStock.length} produk perlu di-restock</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Search */}
      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari produk, kategori, atau SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-9"
          />
        </div>
      </div>

      {/* Product Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Produk</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Kategori</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Harga</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Terjual</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Omzet</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Margin</th>
                <th className="text-center py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Stok</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors duration-100"
                >
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{product.name}</p>
                      <p className="text-xs text-slate-400 font-mono">{product.sku}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{product.category}</td>
                  <td className="py-3 px-4 text-right tabular-nums text-slate-900 dark:text-white">{formatRupiah(product.price)}</td>
                  <td className="py-3 px-4 text-right tabular-nums text-slate-900 dark:text-white">{product.totalQuantity}</td>
                  <td className="py-3 px-4 text-right tabular-nums font-medium text-slate-900 dark:text-white">{formatRupiah(product.totalSales)}</td>
                  <td className="py-3 px-4 text-right tabular-nums">
                    <span className={cn(
                      product.margin >= 40 ? 'text-success dark:text-success-dark' :
                      product.margin >= 20 ? 'text-warning dark:text-warning-dark' :
                      'text-danger dark:text-danger-dark'
                    )}>
                      {product.margin.toFixed(0)}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={cn(
                      'inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-semibold',
                      product.stock === 0 ? 'bg-danger-soft dark:bg-danger-dark-soft text-danger dark:text-danger-dark' :
                      product.stock <= 10 ? 'bg-warning-soft dark:bg-warning-dark-soft text-warning dark:text-warning-dark' :
                      'bg-success-soft dark:bg-success-dark-soft text-success dark:text-success-dark'
                    )}>
                      {product.stock}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
