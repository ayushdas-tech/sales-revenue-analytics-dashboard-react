import { formatMonthLabel } from './formatters'

/**
 * Pure data-transformation and aggregation utilities.
 * Keeping these outside React components makes business logic reusable,
 * keeps components focused on rendering, and enables fast unit testing with Vitest.
 */

/**
 * Returns sorted unique non-empty values for a given CSV column (e.g., Category, Region).
 */
export function getUniqueOptions(rows, field) {
  if (!Array.isArray(rows) || rows.length === 0) return []
  const values = new Set()
  for (const row of rows) {
    const value = row?.[field]
    if (typeof value === 'string' && value.trim() !== '') {
      values.add(value.trim())
    }
  }
  return Array.from(values).sort((a, b) => a.localeCompare(b))
}

/**
 * Filters transactions by selected Category and Region.
 * Passing 'All' for a filter disables that condition.
 */
export function filterTransactions(rows, { category = 'All', region = 'All' } = {}) {
  if (!Array.isArray(rows)) return []
  return rows.filter((row) => {
    const matchesCategory = category === 'All' || row.Category === category
    const matchesRegion = region === 'All' || row.Region === region
    return matchesCategory && matchesRegion
  })
}

/**
 * Computes all 5 dashboard KPI metrics + profit margin percentage in a single O(n) pass.
 */
export function calculateKpis(rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    return {
      totalRevenue: 0,
      totalOrders: 0,
      totalCustomers: 0,
      averageOrderValue: 0,
      totalProfit: 0,
      profitMargin: 0,
    }
  }

  let totalRevenue = 0
  let totalProfit = 0
  const uniqueCustomers = new Set()

  for (const row of rows) {
    totalRevenue += Number(row.Sales) || 0
    totalProfit += Number(row.Profit) || 0
    if (row.Customer) {
      uniqueCustomers.add(row.Customer)
    }
  }

  const totalOrders = rows.length
  // Guard against division by zero if filtered results are empty
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0
  const profitMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0

  return {
    totalRevenue,
    totalOrders,
    totalCustomers: uniqueCustomers.size,
    averageOrderValue,
    totalProfit,
    profitMargin,
  }
}

/**
 * Aggregates revenue, profit, and order counts by calendar month ("YYYY-MM"),
 * sorted chronologically so time-series charts render left-to-right.
 */
export function aggregateByMonth(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return []

  const monthMap = new Map()

  for (const row of rows) {
    const dateStr = typeof row['Order Date'] === 'string' ? row['Order Date'].trim() : ''
    if (dateStr.length < 7) continue

    const monthKey = dateStr.slice(0, 7) // "YYYY-MM"
    const existing = monthMap.get(monthKey) || {
      monthKey,
      label: formatMonthLabel(monthKey),
      revenue: 0,
      profit: 0,
      orders: 0,
    }

    existing.revenue += Number(row.Sales) || 0
    existing.profit += Number(row.Profit) || 0
    existing.orders += 1
    monthMap.set(monthKey, existing)
  }

  return Array.from(monthMap.values()).sort((a, b) =>
    a.monthKey.localeCompare(b.monthKey),
  )
}

/**
 * Aggregates revenue, profit, and order count by Category, sorted by revenue descending.
 */
export function aggregateByCategory(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return []

  const categoryMap = new Map()

  for (const row of rows) {
    const category = row.Category || 'Uncategorized'
    const existing = categoryMap.get(category) || {
      category,
      revenue: 0,
      profit: 0,
      orders: 0,
    }

    existing.revenue += Number(row.Sales) || 0
    existing.profit += Number(row.Profit) || 0
    existing.orders += 1
    categoryMap.set(category, existing)
  }

  return Array.from(categoryMap.values()).sort((a, b) => b.revenue - a.revenue)
}

/**
 * Aggregates revenue, profit, and order count by Region, sorted by revenue descending.
 */
export function aggregateByRegion(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return []

  const regionMap = new Map()

  for (const row of rows) {
    const region = row.Region || 'Unknown'
    const existing = regionMap.get(region) || {
      region,
      revenue: 0,
      profit: 0,
      orders: 0,
    }

    existing.revenue += Number(row.Sales) || 0
    existing.profit += Number(row.Profit) || 0
    existing.orders += 1
    regionMap.set(region, existing)
  }

  return Array.from(regionMap.values()).sort((a, b) => b.revenue - a.revenue)
}

/**
 * Returns the top N products ranked by total revenue.
 */
export function getTopProducts(rows, limit = 5) {
  if (!Array.isArray(rows) || rows.length === 0) return []

  const productMap = new Map()

  for (const row of rows) {
    const product = row.Product || 'Unknown Product'
    const existing = productMap.get(product) || {
      product,
      revenue: 0,
      quantity: 0,
      orders: 0,
    }

    existing.revenue += Number(row.Sales) || 0
    existing.quantity += Number(row.Quantity) || 0
    existing.orders += 1
    productMap.set(product, existing)
  }

  return Array.from(productMap.values())
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit)
}

/**
 * Performs case-insensitive live search across Customer, Product, and City.
 */
export function searchTransactions(rows, query) {
  if (!Array.isArray(rows)) return []
  const normalized = (query || '').trim().toLowerCase()
  if (!normalized) return rows

  return rows.filter((row) => {
    const customer = String(row.Customer || '').toLowerCase()
    const product = String(row.Product || '').toLowerCase()
    const city = String(row.City || '').toLowerCase()
    return (
      customer.includes(normalized) ||
      product.includes(normalized) ||
      city.includes(normalized)
    )
  })
}

const NUMERIC_COLUMNS = new Set(['Quantity', 'Sales', 'Profit'])

/**
 * Returns a new sorted array of transactions without mutating the input array
 * (required in React so state/memoized arrays stay immutable).
 */
export function sortTransactions(rows, { key = 'Order Date', direction = 'desc' } = {}) {
  if (!Array.isArray(rows) || rows.length === 0) return []

  const multiplier = direction === 'asc' ? 1 : -1
  const isNumeric = NUMERIC_COLUMNS.has(key)

  return [...rows].sort((a, b) => {
    const valA = a?.[key]
    const valB = b?.[key]

    if (isNumeric) {
      return ((Number(valA) || 0) - (Number(valB) || 0)) * multiplier
    }

    return String(valA || '').localeCompare(String(valB || '')) * multiplier
  })
}
