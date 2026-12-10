/**
 * Displays a clear, accessible error banner if fetching or parsing the CSV fails.
 */
export default function ErrorMessage({ message }) {
  return (
    <div className="status-state status-state--error" role="alert">
      <h2>Unable to Load Sales Data</h2>
      <p>{message}</p>
      <p className="error-hint">
        Verify that <code>public/sales_data.csv</code> is present and reload the
        page.
      </p>
    </div>
  )
}
