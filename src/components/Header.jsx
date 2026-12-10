/**
 * Top application header displaying the dashboard title, reporting period,
 * and active record count. Uses semantic <header> for accessibility.
 */
export default function Header({ totalRows, filteredRows }) {
  return (
    <header className="dashboard-header">
      <div className="header-brand">
        <span className="header-badge" aria-hidden="true">
          FY 2026 Analytics
        </span>
        <h1>Sales &amp; Revenue Analytics Dashboard</h1>
        <p className="header-subtitle">
          Reporting period: 01 Jan 2026 &ndash; 26 Aug 2026
        </p>
      </div>

      {totalRows > 0 && (
        <div className="header-summary" aria-live="polite">
          Showing <strong>{filteredRows}</strong> of <strong>{totalRows}</strong>{' '}
          orders
        </div>
      )}
    </header>
  )
}
