import { useMemo } from 'react'
import {
  getDashboardSummary,
  getSalesTrend,
  getTopProducts,
  orders,
  products,
} from '../lib/mockData'

/**
 * Simulates async data fetching for the dashboard
 * In production, this would use @tanstack/react-query with real API calls
 */
export function useDashboardSummary() {
  return useMemo(() => getDashboardSummary(), [])
}

export function useSalesTrend(days = 30) {
  return useMemo(() => getSalesTrend(days), [days])
}

export function useTopProducts(limit = 5) {
  return useMemo(() => getTopProducts(limit), [limit])
}

export function useOrders() {
  return useMemo(() => orders, [])
}

export function useProducts() {
  return useMemo(() => products, [])
}
