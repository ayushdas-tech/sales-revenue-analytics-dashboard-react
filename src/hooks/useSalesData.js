import { useEffect, useState } from 'react'
import Papa from 'papaparse'

/**
 * Custom hook that fetches and parses `/sales_data.csv` once on mount.
 * Encapsulating data-fetching logic in a custom hook keeps `App.jsx` clean
 * and gives the UI explicit `loading`, `error`, and `data` states.
 */
export function useSalesData() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // AbortController cancels the in-flight request if the component unmounts
    // (for example, during React 18 StrictMode's double-invoke in development).
    const controller = new AbortController()

    async function loadSalesCsv() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch('/sales_data.csv', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(
            `Failed to load sales data (HTTP ${response.status} ${response.statusText})`,
          )
        }

        const csvText = await response.text()

        const parsed = Papa.parse(csvText, {
          header: true,
          dynamicTyping: true, // Automatically converts Quantity, Sales, Profit to numbers
          skipEmptyLines: true, // Prevents trailing newline from creating an empty row
        })

        if (parsed.errors && parsed.errors.length > 0 && parsed.data.length === 0) {
          throw new Error(`CSV parsing failed: ${parsed.errors[0].message}`)
        }

        // Filter out any malformed rows missing an Order ID
        const validRows = parsed.data.filter(
          (row) => row && typeof row['Order ID'] === 'string' && row['Order ID'].trim() !== '',
        )

        setData(validRows)
      } catch (err) {
        // Ignore expected AbortError when StrictMode cleans up the first effect run
        if (err.name === 'AbortError') return
        setError(err.message || 'An unexpected error occurred while loading sales data.')
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadSalesCsv()

    return () => {
      controller.abort()
    }
  }, [])

  return { data, loading, error }
}
