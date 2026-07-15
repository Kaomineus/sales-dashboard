/**
 * Mock data for Sales Dashboard demo
 * In production, these would come from the API
 */

export const products = [
  { id: 1, name: 'Kemeja Flanel Premium', category: 'Fashion', price: 149000, cost: 85000, stock: 42, sku: 'KFL-001' },
  { id: 2, name: 'Celana Chino Slim Fit', category: 'Fashion', price: 179000, cost: 105000, stock: 28, sku: 'CCS-002' },
  { id: 3, name: 'Sepatu Sneakers Urban', category: 'Footwear', price: 299000, cost: 175000, stock: 15, sku: 'SSU-003' },
  { id: 4, name: 'Tas Ransel Canvas', category: 'Aksesoris', price: 199000, cost: 110000, stock: 8, sku: 'TRC-004' },
  { id: 5, name: 'Jam Tangan Digital', category: 'Aksesoris', price: 249000, cost: 140000, stock: 33, sku: 'JTD-005' },
  { id: 6, name: 'Topi Baseball Casual', category: 'Fashion', price: 89000, cost: 45000, stock: 55, sku: 'TBC-006' },
  { id: 7, name: 'Kacamata Hitam Retro', category: 'Aksesoris', price: 159000, cost: 80000, stock: 3, sku: 'KHR-007' },
  { id: 8, name: 'Dompet Kulit Sintetis', category: 'Aksesoris', price: 119000, cost: 60000, stock: 20, sku: 'DKS-008' },
  { id: 9, name: 'Jaket Hoodie Fleece', category: 'Fashion', price: 229000, cost: 135000, stock: 12, sku: 'JHF-009' },
  { id: 10, name: 'Sandal Gunung Outdoor', category: 'Footwear', price: 139000, cost: 75000, stock: 0, sku: 'SGO-010' },
]

const statuses = ['paid', 'paid', 'paid', 'pending', 'paid', 'paid', 'cancelled', 'paid', 'paid', 'refunded', 'paid', 'pending']

function generateOrders(count = 50) {
  const orders = []
  for (let i = 1; i <= count; i++) {
    const itemsCount = Math.floor(Math.random() * 3) + 1
    const items = []
    let total = 0

    for (let j = 0; j < itemsCount; j++) {
      const product = products[Math.floor(Math.random() * products.length)]
      const qty = Math.floor(Math.random() * 3) + 1
      const subtotal = product.price * qty
      total += subtotal
      items.push({
        productId: product.id,
        productName: product.name,
        quantity: qty,
        price: product.price,
        subtotal,
      })
    }

    const daysAgo = Math.floor(Math.random() * 60)
    const date = new Date()
    date.setDate(date.getDate() - daysAgo)

    orders.push({
      id: `INV-${String(i).padStart(4, '0')}`,
      customer: `Pelanggan ${i}`,
      date: date.toISOString(),
      total,
      status: statuses[i % statuses.length],
      channel: ['online', 'offline', 'marketplace'][Math.floor(Math.random() * 3)],
      items,
    })
  }
  return orders.sort((a, b) => new Date(b.date) - new Date(a.date))
}

export const orders = generateOrders(50)

// Aggregate sales by day for the last 30 days
export function getSalesTrend(days = 30) {
  const trend = []
  const now = new Date()

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]

    // Filter orders for this day
    const dayOrders = orders.filter(o => o.date.startsWith(dateStr))
    const totalSales = dayOrders.reduce((sum, o) => sum + o.total, 0)
    const orderCount = dayOrders.length

    trend.push({
      date: dateStr,
      label: date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
      sales: totalSales,
      orders: orderCount,
    })
  }
  return trend
}

// Aggregate sales by product
export function getTopProducts(limit = 5) {
  const productMap = {}

  orders.forEach(order => {
    order.items.forEach(item => {
      if (!productMap[item.productName]) {
        productMap[item.productName] = {
          name: item.productName,
          totalSales: 0,
          totalQuantity: 0,
          orders: 0,
        }
      }
      productMap[item.productName].totalSales += item.subtotal
      productMap[item.productName].totalQuantity += item.quantity
      productMap[item.productName].orders += 1
    })
  })

  return Object.values(productMap)
    .sort((a, b) => b.totalSales - a.totalSales)
    .slice(0, limit)
}

// Get dashboard summary
export function getDashboardSummary() {
  const now = new Date()
  const thirtyDaysAgo = new Date(now)
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const sevenDaysAgo = new Date(now)
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

  const recentOrders = orders.filter(o => new Date(o.date) >= thirtyDaysAgo)
  const weekOrders = orders.filter(o => new Date(o.date) >= sevenDaysAgo)

  const totalOmzet = recentOrders.reduce((sum, o) => sum + o.total, 0)
  const totalOrders = recentOrders.length
  const aov = totalOrders > 0 ? totalOmzet / totalOrders : 0

  // Previous period (30 days before)
  const sixtyDaysAgo = new Date(now)
  sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60)
  const prevOrders = orders.filter(
    o => new Date(o.date) >= sixtyDaysAgo && new Date(o.date) < thirtyDaysAgo
  )
  const prevOmzet = prevOrders.reduce((sum, o) => sum + o.total, 0)

  const growth = prevOmzet > 0 ? ((totalOmzet - prevOmzet) / prevOmzet) * 100 : 0
  const weekOmzet = weekOrders.reduce((sum, o) => sum + o.total, 0)

  // Sales by channel
  const channelMap = {}
  recentOrders.forEach(o => {
    channelMap[o.channel] = (channelMap[o.channel] || 0) + o.total
  })

  return {
    totalOmzet,
    totalOrders,
    aov,
    growth,
    weekOmzet,
    channelSales: Object.entries(channelMap).map(([name, value]) => ({ name, value })),
  }
}

export function getLowStockProducts() {
  return products.filter(p => p.stock > 0 && p.stock <= 10)
}

export function getOutOfStockProducts() {
  return products.filter(p => p.stock === 0)
}
