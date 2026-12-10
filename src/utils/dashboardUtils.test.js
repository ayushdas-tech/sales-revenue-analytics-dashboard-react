import { describe, expect, it } from 'vitest'
import {
  aggregateByMonth,
  calculateKpis,
  filterTransactions,
  getTopProducts,
} from './analytics'
import { formatCurrency, formatDate } from './formatters'

const SAMPLE_ROWS = [
  {
    'Order ID': 'ORD-2026-0001',
    'Order Date': '2026-02-10',
    Customer: 'Aarav Sharma',
    Product: 'Phone X',
    Category: 'Electronics',
    City: 'Mumbai',
    Region: 'West',
    Quantity: 1,
    Sales: 50000,
    Profit: 10000,
  },
  {
    'Order ID': 'ORD-2026-0002',
    'Order Date': '2026-01-05',
    Customer: 'Aarav Sharma',
    Product: 'Cotton Kurta',
    Category: 'Fashion',
    City: 'Jaipur',
    Region: 'North',
    Quantity: 2,
    Sales: 3000,
    Profit: 1200,
  },
  {
    'Order ID': 'ORD-2026-0003',
    'Order Date': '2026-01-20',
    Customer: 'Neha Hegde',
    Product: 'Yoga Mat',
    Category: 'Sports',
    City: 'Chennai',
    Region: 'South',
    Quantity: 1,
    Sales: 1000,
    Profit: 400,
  },
  {
    'Order ID': 'ORD-2026-0004',
    'Order Date': '2026-02-18',
    Customer: 'Riya Kulkarni',
    Product: 'Phone X',
    Category: 'Electronics',
    City: 'Pune',
    Region: 'West',
    Quantity: 2,
    Sales: 100000,
    Profit: 20000,
  },
]

describe('calculateKpis', () => {
  it('computes totals, unique customers, AOV, and profit margin %', () => {
    const kpis = calculateKpis(SAMPLE_ROWS)

    expect(kpis.totalRevenue).toBe(154000)
    expect(kpis.totalOrders).toBe(4)
    expect(kpis.totalCustomers).toBe(3) // Aarav Sharma appears twice
    expect(kpis.averageOrderValue).toBe(38500)
    expect(kpis.totalProfit).toBe(31600)
    expect(kpis.profitMargin).toBeCloseTo((31600 / 154000) * 100, 4)
  })

  it('returns zeroed metrics for an empty dataset without NaN', () => {
    expect(calculateKpis([])).toEqual({
      totalRevenue: 0,
      totalOrders: 0,
      totalCustomers: 0,
      averageOrderValue: 0,
      totalProfit: 0,
      profitMargin: 0,
    })
  })
})

describe('formatCurrency and formatDate', () => {
  it('formats INR amounts with en-IN lakhs/crores grouping', () => {
    expect(formatCurrency(1234567)).toBe('₹12,34,567')
    expect(formatCurrency(0)).toBe('₹0')
  })

  it('formats YYYY-MM-DD dates as DD MMM YYYY without timezone drift', () => {
    expect(formatDate('2026-01-01')).toBe('01 Jan 2026')
    expect(formatDate('2026-08-26')).toBe('26 Aug 2026')
  })
})

describe('aggregateByMonth', () => {
  it('groups sales, profit, and orders by month in chronological order', () => {
    const monthly = aggregateByMonth(SAMPLE_ROWS)

    expect(monthly).toEqual([
      {
        monthKey: '2026-01',
        label: 'Jan 2026',
        revenue: 4000,
        profit: 1600,
        orders: 2,
      },
      {
        monthKey: '2026-02',
        label: 'Feb 2026',
        revenue: 150000,
        profit: 30000,
        orders: 2,
      },
    ])
  })
})

describe('filterTransactions and getTopProducts', () => {
  it('filters by category and region and ranks top products by revenue', () => {
    const westElectronics = filterTransactions(SAMPLE_ROWS, {
      category: 'Electronics',
      region: 'West',
    })
    expect(westElectronics).toHaveLength(2)

    const topProducts = getTopProducts(SAMPLE_ROWS, 2)
    expect(topProducts.map((p) => p.product)).toEqual(['Phone X', 'Cotton Kurta'])
    expect(topProducts[0].revenue).toBe(150000)
  })
})
