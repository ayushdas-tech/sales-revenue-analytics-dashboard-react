import Pagination from './Pagination'
import { formatCurrency, formatDate, formatNumber } from '../utils/formatters'

const COLUMNS = [
  { key: 'Order ID', label: 'Order ID', align: 'left' },
  { key: 'Order Date', label: 'Order Date', align: 'left' },
  { key: 'Customer', label: 'Customer', align: 'left' },
  { key: 'Product', label: 'Product', align: 'left' },
  { key: 'Category', label: 'Category', align: 'left' },
  { key: 'City', label: 'City', align: 'left' },
  { key: 'Region', label: 'Region', align: 'left' },
  { key: 'Quantity', label: 'Qty', align: 'right' },
  { key: 'Sales', label: 'Sales', align: 'right' },
  { key: 'Profit', label: 'Profit', align: 'right' },
]

/**
 * Displays searchable, sortable, paginated order transactions.
 * All state (searchQuery, sortConfig, currentPage) is lifted to App.jsx
 * so pagination automatically resets when search or filters change.
 */
export default function TransactionsTable({
  rows,
  totalFilteredCount,
  searchQuery,
  onSearchChange,
  sortConfig,
  onSortChange,
  currentPage,
  totalPages,
  pageSize,
  onPageChange,
}) {
  const getAriaSort = (columnKey) => {
    if (sortConfig.key !== columnKey) return 'none'
    return sortConfig.direction === 'asc' ? 'ascending' : 'descending'
  }

  const getSortIndicator = (columnKey) => {
    if (sortConfig.key !== columnKey) return '↕'
    return sortConfig.direction === 'asc' ? '↑' : '↓'
  }

  return (
    <section className="table-card" aria-label="Transactions table">
      <div className="table-header">
        <div>
          <h2>Recent Transactions</h2>
          <p className="table-subtitle">
            {formatNumber(totalFilteredCount)} matching orders
          </p>
        </div>

        <div className="search-box">
          <label htmlFor="transaction-search" className="sr-only">
            Search transactions by customer, product, or city
          </label>
          <input
            id="transaction-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by customer, product, or city..."
          />
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="empty-state">
          <p>No transactions match your current filters or search query.</p>
        </div>
      ) : (
        <>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  {COLUMNS.map((col) => (
                    <th
                      key={col.key}
                      scope="col"
                      className={col.align === 'right' ? 'text-right' : ''}
                      aria-sort={getAriaSort(col.key)}
                    >
                      <button
                        type="button"
                        className="sort-btn"
                        onClick={() => onSortChange(col.key)}
                      >
                        <span>{col.label}</span>
                        <span className="sort-icon" aria-hidden="true">
                          {getSortIndicator(col.key)}
                        </span>
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row['Order ID']}>
                    <td className="mono-cell">{row['Order ID']}</td>
                    <td className="nowrap-cell">
                      {formatDate(row['Order Date'])}
                    </td>
                    <td>{row.Customer}</td>
                    <td className="product-cell">{row.Product}</td>
                    <td>
                      <span className="category-pill">{row.Category}</span>
                    </td>
                    <td>{row.City}</td>
                    <td>{row.Region}</td>
                    <td className="text-right">{formatNumber(row.Quantity)}</td>
                    <td className="text-right font-medium">
                      {formatCurrency(row.Sales)}
                    </td>
                    <td className="text-right profit-cell">
                      {formatCurrency(row.Profit)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalFilteredCount}
            pageSize={pageSize}
            onPageChange={onPageChange}
          />
        </>
      )}
    </section>
  )
}
