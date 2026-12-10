# Sales & Revenue Analytics Dashboard (React)

- **Live Demo:** https://sales-revenue-analytics-react.netlify.app
- **GitHub Repository:** https://github.com/ayushdas-tech/sales-revenue-analytics-dashboard-react

An interactive, responsive executive sales analytics dashboard built with **React 18**, **Vite**, **Chart.js**, and **PapaParse**. It loads order transaction data (`public/sales_data.csv`, 01 Jan 2026 – 26 Aug 2026) and transforms it into real-time KPIs, six interactive visualizations, and a searchable, sortable, paginated transactions table.

## Features

- **5 Executive KPI Cards**: Total Revenue, Total Orders, Total Customers (unique), Average Order Value, and Total Profit with profit margin percentage.
- **6 Interactive Charts (`chart.js` + `react-chartjs-2`)**:
  - Monthly Revenue (Line chart)
  - Monthly Orders (Bar chart)
  - Revenue by Category (Doughnut chart)
  - Profit by Category (Bar chart)
  - Revenue by Region (Polar Area chart)
  - Top 5 Products by Revenue (Horizontal Bar chart)
- **Dynamic Filtering**: Filter by **Category** and **Region** to recalculate all KPIs, charts, and table rows simultaneously, with a one-click reset.
- **Transactions Table**: Live search (Customer, Product, or City), ascending/descending sorting across all columns, and 10-row-per-page pagination.
- **Locale-Aware Formatting**: Currency formatted with `Intl.NumberFormat('en-IN')` (lakhs/crores INR grouping) and dates formatted as `DD MMM YYYY`.
- **Resilient & Accessible UI**: Explicit loading, error, and empty states, semantic HTML landmarks, labeled inputs, and `aria-label` attributes on charts.

## Tech Stack

- **UI Framework**: React 18 (functional components + hooks, JavaScript)
- **Build Tool**: Vite
- **Charts**: Chart.js 4 + react-chartjs-2
- **CSV Parsing**: PapaParse
- **Styling**: Plain CSS (Flexbox + CSS Grid, no external UI library)
- **Testing & Linting**: Vitest + ESLint

## Folder Structure

```text
├── public/
│   └── sales_data.csv           # Served statically for fetch('/sales_data.csv')
├── src/
│   ├── components/
│   │   ├── CategoryChart.jsx    # Doughnut chart: Revenue by Category
│   │   ├── ChartCard.jsx        # Shared card wrapper + empty state for charts
│   │   ├── ErrorMessage.jsx     # Accessible error banner
│   │   ├── FiltersBar.jsx       # Controlled Category & Region dropdowns
│   │   ├── Header.jsx           # Title, date range, and order count badge
│   │   ├── KpiCard.jsx          # Single KPI metric card
│   │   ├── KpiGrid.jsx          # Responsive 5-card KPI grid
│   │   ├── Loader.jsx           # Loading spinner state
│   │   ├── OrdersChart.jsx      # Bar chart: Monthly Orders
│   │   ├── Pagination.jsx       # 10-rows/page navigation controls
│   │   ├── ProfitChart.jsx      # Bar chart: Profit by Category
│   │   ├── RegionChart.jsx      # Polar area chart: Revenue by Region
│   │   ├── RevenueTrendChart.jsx# Line chart: Monthly Revenue
│   │   ├── TopProductsChart.jsx # Horizontal bar chart: Top 5 Products
│   │   └── TransactionsTable.jsx# Searchable, sortable table + pagination
│   ├── hooks/
│   │   └── useSalesData.js      # Custom hook: fetch + PapaParse + loading/error state
│   ├── utils/
│   │   ├── analytics.js         # Pure KPI, aggregation, filter, search & sort helpers
│   │   ├── chartSetup.js        # One-time Chart.js registration & shared palette
│   │   ├── formatters.js        # INR currency, number, percentage & date formatters
│   │   └── dashboardUtils.test.js # Vitest unit tests for pure utilities
│   ├── App.css                  # Responsive Grid/Flexbox styles
│   ├── App.jsx                  # Lifted state, useMemo aggregations, component tree
│   ├── index.css                # CSS variables & base reset
│   └── main.jsx                 # React 18 StrictMode entry point
├── index.html
├── package.json
└── vite.config.js
```

## How to Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
3. Run unit tests and ESLint checks:
   ```bash
   npm test
   npm run lint
   ```

## How to Build for Production

```bash
npm run build
```

Vite outputs the optimized production bundle into the `dist/` directory. You can preview the production build locally with `npm run preview`.

## Interview Talking Points

1. **State Management (Lifting State Up + Props)**:
   All interactive UI state (`selectedCategory`, `selectedRegion`, `searchQuery`, `sortConfig`, `currentPage`) lives in `App.jsx` via `useState` and flows down to presentational components through props. This keeps every child component predictable and makes cross-component coordination effortless—for example, changing a filter or search query automatically resets `currentPage` to `1` so users never land on an empty page.

2. **Performance with `useMemo` (Separating Aggregation Pipelines)**:
   Rather than recomputing everything on every render, `App.jsx` splits derived data into staged `useMemo` hooks: `filteredData` only updates when filters change, and the KPI and chart aggregations (`kpis`, `monthlyData`, `categoryData`, `regionData`, `topProductsData`) depend only on `filteredData`. As a result, typing in the table search box or flipping pages only recalculates `searchedAndSortedData` / `paginatedRows` without re-aggregating or redrawing the six charts.

3. **Data Fetching (`useSalesData` Custom Hook)**:
   Fetching and parsing `/sales_data.csv` is encapsulated inside a dedicated `useSalesData()` hook using `useEffect`, `async/await`, `fetch`, and PapaParse (`header: true, dynamicTyping: true, skipEmptyLines: true`). It uses an `AbortController` cleanup function to cancel in-flight requests on unmount (handling React 18 StrictMode's double effect invocation in development) and returns explicit `{ data, loading, error }` states so the UI renders clean loading, error, and empty views.
