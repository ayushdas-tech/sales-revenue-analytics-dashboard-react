/**
 * Formatting helpers for currency (INR), numbers, percentages, and dates.
 * Kept as pure functions in /src/utils so they are deterministic and easy to unit-test.
 */

const inrFormatterCache = new Map()

/**
 * Formats a numeric value in Indian Rupees using the 'en-IN' locale
 * so numbers use lakhs/crores grouping (e.g., ₹12,34,567).
 */
export function formatCurrency(amount, maximumFractionDigits = 0) {
  const numericValue = Number(amount)
  const safeValue = Number.isFinite(numericValue) ? numericValue : 0

  if (!inrFormatterCache.has(maximumFractionDigits)) {
    inrFormatterCache.set(
      maximumFractionDigits,
      new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits,
      }),
    )
  }

  return inrFormatterCache.get(maximumFractionDigits).format(safeValue)
}

const numberFormatter = new Intl.NumberFormat('en-IN')

/**
 * Formats plain integer counts (orders, customers, quantities) with Indian grouping.
 */
export function formatNumber(value) {
  const numericValue = Number(value)
  const safeValue = Number.isFinite(numericValue) ? numericValue : 0
  return numberFormatter.format(safeValue)
}

/**
 * Formats a percentage value with fixed decimal precision (e.g., "24.5%").
 */
export function formatPercentage(value, decimals = 1) {
  const numericValue = Number(value)
  const safeValue = Number.isFinite(numericValue) ? numericValue : 0
  return `${safeValue.toFixed(decimals)}%`
}

const MONTH_SHORT_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

/**
 * Formats an ISO date string ("YYYY-MM-DD") as "DD MMM YYYY" (e.g., "01 Jan 2026").
 * Parsing the date parts directly avoids timezone shifts that occur with `new Date("YYYY-MM-DD")`
 * in non-UTC browsers.
 */
export function formatDate(dateString) {
  if (!dateString || typeof dateString !== 'string') return '—'

  const match = dateString.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) return dateString

  const [, year, monthStr, day] = match
  const monthIndex = Number(monthStr) - 1
  const monthName = MONTH_SHORT_NAMES[monthIndex]

  if (!monthName) return dateString
  return `${day} ${monthName} ${year}`
}

/**
 * Converts a "YYYY-MM" grouping key into a short readable chart label like "Jan 2026".
 */
export function formatMonthLabel(monthKey) {
  if (!monthKey || typeof monthKey !== 'string') return ''
  const [year, monthStr] = monthKey.split('-')
  const monthIndex = Number(monthStr) - 1
  const monthName = MONTH_SHORT_NAMES[monthIndex]
  return monthName ? `${monthName} ${year}` : monthKey
}
