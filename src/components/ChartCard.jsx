/**
 * Reusable wrapper around every chart to guarantee consistent card styling,
 * accessible headings, fixed responsive chart container height, and empty states.
 */
export default function ChartCard({ title, subtitle, isEmpty = false, children }) {
  return (
    <article className="chart-card">
      <div className="chart-card-header">
        <div>
          <h2 className="chart-title">{title}</h2>
          {subtitle && <p className="chart-subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="chart-body">
        {isEmpty ? (
          <div className="empty-state empty-state--compact">
            No data available for the selected filters.
          </div>
        ) : (
          children
        )}
      </div>
    </article>
  )
}
