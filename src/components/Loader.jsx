/**
 * Accessible loading indicator shown while sales_data.csv is being fetched and parsed.
 */
export default function Loader({ message = 'Loading sales analytics...' }) {
  return (
    <div className="status-state" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  )
}
