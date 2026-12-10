import KpiCard from './KpiCard'
import {
  formatCurrency,
  formatNumber,
  formatPercentage,
} from '../utils/formatters'

/**
 * Renders the 5 primary executive KPI cards inside a responsive CSS Grid.
 * Receives already-computed KPI numbers from App.jsx via props.
 */
export default function KpiGrid({ kpis }) {
  return (
    <section className="kpi-grid" aria-label="Key performance indicators">
      <KpiCard
        title="Total Revenue"
        value={formatCurrency(kpis.totalRevenue)}
        subtitle="Gross sales across selected filters"
        accent="blue"
      />
      <KpiCard
        title="Total Orders"
        value={formatNumber(kpis.totalOrders)}
        subtitle="Completed order records"
        accent="teal"
      />
      <KpiCard
        title="Total Customers"
        value={formatNumber(kpis.totalCustomers)}
        subtitle="Unique buying customers"
        accent="violet"
      />
      <KpiCard
        title="Average Order Value"
        value={formatCurrency(kpis.averageOrderValue)}
        subtitle="Revenue divided by orders"
        accent="amber"
      />
      <KpiCard
        title="Total Profit"
        value={formatCurrency(kpis.totalProfit)}
        badge={`${formatPercentage(kpis.profitMargin)} margin`}
        subtitle="Net profit and overall margin"
        accent="emerald"
      />
    </section>
  )
}
