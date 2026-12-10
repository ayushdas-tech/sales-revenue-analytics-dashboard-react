import { useMemo, useState } from 'react'
import './utils/chartSetup' // Register Chart.js modules once at app entry
import './App.css'
import { useSalesData } from './hooks/useSalesData'
import {
  aggregateByCategory,
  aggregateByMonth,
  aggregateByRegion,
  calculateKpis,
  filterTransactions,
  getTopProducts,
  getUniqueOptions,
  searchTransactions,
  sortTransactions,
} from './utils/analytics'
import Header from './components/Header'
import FiltersBar from './components/FiltersBar'
import KpiGrid from './components/KpiGrid'
import RevenueTrendChart from './components/RevenueTrendChart'
import OrdersChart from './components/OrdersChart'
import CategoryChart from './components/CategoryChart'
import ProfitChart from './components/ProfitChart'
import RegionChart from './components/RegionChart'
import TopProductsChart from './components/TopProductsChart'
import TransactionsTable from './components/TransactionsTable'
import Loader from './components/Loader'
import ErrorMessage from './components/ErrorMessage'

const PAGE_SIZE = 10

/**
 * Root dashboard component.
 * Owns UI state (filters, search, sorting, pagination) and passes derived data
 * down to presentational components via props.
 */
export default function App() {
  const { data, loading, error } = useSalesData()

  // Lifted UI state so multiple child components stay synchronized
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedRegion, setSelectedRegion] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortConfig, setSortConfig] = useState({
    key: 'Order Date',
    direction: 'desc',
  })
  const [currentPage, setCurrentPage] = useState(1)

  // Dropdown options depend only on the raw dataset, so they compute once after CSV load
  const categories = useMemo(() => getUniqueOptions(data, 'Category'), [data])
  const regions = useMemo(() => getUniqueOptions(data, 'Region'), [data])

  // Primary filtered dataset shared by all 5 KPIs, 6 charts, and the transactions table
  const filteredData = useMemo(
    () =>
      filterTransactions(data, {
        category: selectedCategory,
        region: selectedRegion,
      }),
    [data, selectedCategory, selectedRegion],
  )

  // Memoize KPI and chart aggregations separately from search/sort/page state
  // so typing in the table search box never forces charts to re-calculate.
  const kpis = useMemo(() => calculateKpis(filteredData), [filteredData])
  const monthlyData = useMemo(() => aggregateByMonth(filteredData), [filteredData])
  const categoryData = useMemo(
    () => aggregateByCategory(filteredData),
    [filteredData],
  )
  const regionData = useMemo(() => aggregateByRegion(filteredData), [filteredData])
  const topProductsData = useMemo(
    () => getTopProducts(filteredData, 5),
    [filteredData],
  )

  // Table-specific transformations: live search + immutable sorting + pagination
  const searchedAndSortedData = useMemo(() => {
    const searched = searchTransactions(filteredData, searchQuery)
    return sortTransactions(searched, sortConfig)
  }, [filteredData, searchQuery, sortConfig])

  const totalPages = Math.max(
    1,
    Math.ceil(searchedAndSortedData.length / PAGE_SIZE),
  )

  const paginatedRows = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE
    return searchedAndSortedData.slice(startIndex, startIndex + PAGE_SIZE)
  }, [searchedAndSortedData, currentPage])

  // Reset pagination to page 1 whenever the result set or sort order changes
  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handleRegionChange = (region) => {
    setSelectedRegion(region)
    setCurrentPage(1)
  }

  const handleResetFilters = () => {
    setSelectedCategory('All')
    setSelectedRegion('All')
    setCurrentPage(1)
  }

  const handleSearchChange = (query) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  const handleSortChange = (columnKey) => {
    setSortConfig((prev) => ({
      key: columnKey,
      direction:
        prev.key === columnKey && prev.direction === 'asc' ? 'desc' : 'asc',
    }))
    setCurrentPage(1)
  }

  return (
    <div className="dashboard-container">
      <Header totalRows={data.length} filteredRows={filteredData.length} />

      <main className="dashboard-main">
        {loading && <Loader />}

        {!loading && error && <ErrorMessage message={error} />}

        {!loading && !error && data.length === 0 && (
          <div className="status-state" role="status">
            <h2>No Sales Records Found</h2>
            <p>
              The CSV loaded successfully, but it does not contain any order
              rows.
            </p>
          </div>
        )}

        {!loading && !error && data.length > 0 && (
          <>
            <FiltersBar
              categories={categories}
              regions={regions}
              selectedCategory={selectedCategory}
              selectedRegion={selectedRegion}
              onCategoryChange={handleCategoryChange}
              onRegionChange={handleRegionChange}
              onResetFilters={handleResetFilters}
            />

            <KpiGrid kpis={kpis} />

            <section className="charts-grid" aria-label="Sales analytics charts">
              <RevenueTrendChart data={monthlyData} />
              <OrdersChart data={monthlyData} />
              <CategoryChart data={categoryData} />
              <ProfitChart data={categoryData} />
              <RegionChart data={regionData} />
              <TopProductsChart data={topProductsData} />
            </section>

            <TransactionsTable
              rows={paginatedRows}
              totalFilteredCount={searchedAndSortedData.length}
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              sortConfig={sortConfig}
              onSortChange={handleSortChange}
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={PAGE_SIZE}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </main>
    </div>
  )
}
