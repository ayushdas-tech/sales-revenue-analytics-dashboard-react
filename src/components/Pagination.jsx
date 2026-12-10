/**
 * Accessible pagination bar for navigating transaction pages (10 rows per page).
 * Uses a compact sliding window of page numbers so wide datasets stay tidy on mobile.
 */
export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}) {
  if (totalPages <= 1) return null

  const startItem = (currentPage - 1) * pageSize + 1
  const endItem = Math.min(currentPage * pageSize, totalItems)

  // Build compact page list with ellipsis when totalPages > 7
  const getPageNumbers = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, index) => index + 1)
    }

    const pages = [1]
    const left = Math.max(2, currentPage - 1)
    const right = Math.min(totalPages - 1, currentPage + 1)

    if (left > 2) pages.push('ellipsis-left')
    for (let page = left; page <= right; page += 1) {
      pages.push(page)
    }
    if (right < totalPages - 1) pages.push('ellipsis-right')
    pages.push(totalPages)

    return pages
  }

  return (
    <nav className="pagination" aria-label="Transactions pagination">
      <p className="pagination-info">
        Showing <strong>{startItem}</strong>&ndash;<strong>{endItem}</strong> of{' '}
        <strong>{totalItems}</strong> transactions
      </p>

      <div className="pagination-controls">
        <button
          type="button"
          className="page-btn"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          Prev
        </button>

        {getPageNumbers().map((item) =>
          typeof item === 'string' ? (
            <span key={item} className="page-ellipsis" aria-hidden="true">
              &hellip;
            </span>
          ) : (
            <button
              key={item}
              type="button"
              className={`page-btn ${item === currentPage ? 'is-active' : ''}`}
              onClick={() => onPageChange(item)}
              aria-current={item === currentPage ? 'page' : undefined}
              aria-label={`Page ${item}`}
            >
              {item}
            </button>
          ),
        )}

        <button
          type="button"
          className="page-btn"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          Next
        </button>
      </div>
    </nav>
  )
}
