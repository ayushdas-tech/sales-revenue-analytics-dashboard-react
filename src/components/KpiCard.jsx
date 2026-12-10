/**
 * Presentational card for a single KPI metric.
 * Supports an optional highlight badge (used to show profit margin % on Total Profit).
 */
export default function KpiCard({ title, value, subtitle, badge, accent = 'blue' }) {
  return (
    <article className={`kpi-card kpi-card--${accent}`}>
      <div className="kpi-card-header">
        <h2 className="kpi-title">{title}</h2>
        {badge && <span className="kpi-badge">{badge}</span>}
      </div>
      <p className="kpi-value">{value}</p>
      {subtitle && <p className="kpi-subtitle">{subtitle}</p>}
    </article>
  )
}
