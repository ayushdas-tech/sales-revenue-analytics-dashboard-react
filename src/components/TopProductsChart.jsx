import { useMemo } from 'react'
import { Bar } from 'react-chartjs-2'
import ChartCard from './ChartCard'
import { formatCompactInr } from '../utils/chartSetup'
import { formatCurrency } from '../utils/formatters'

function truncateLabel(text, maxLength = 24) {
  if (!text || text.length <= maxLength) return text
  return `${text.slice(0, maxLength - 1)}…`
}

/**
 * Horizontal bar chart (indexAxis: 'y') highlighting the Top 5 products by revenue.
 * Long product titles are truncated on the axis but preserved in full inside tooltips.
 */
export default function TopProductsChart({ data }) {
  const chartData = useMemo(
    () => ({
      labels: data.map((item) => truncateLabel(item.product)),
      datasets: [
        {
          label: 'Revenue (INR)',
          data: data.map((item) => item.revenue),
          backgroundColor: 'rgba(124, 58, 237, 0.82)',
          borderColor: '#7c3aed',
          borderWidth: 1,
          borderRadius: 6,
          maxBarThickness: 28,
        },
      ],
    }),
    [data],
  )

  const options = useMemo(
    () => ({
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => {
              const index = items?.[0]?.dataIndex ?? 0
              return data[index]?.product || ''
            },
            label: (ctx) => `Revenue: ${formatCurrency(ctx.parsed.x)}`,
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          ticks: {
            callback: (value) => formatCompactInr(value),
          },
        },
        y: {
          grid: { display: false },
        },
      },
    }),
    [data],
  )

  return (
    <ChartCard
      title="Top 5 Products by Revenue"
      subtitle="Highest-grossing products in current view"
      isEmpty={data.length === 0}
    >
      <Bar
        data={chartData}
        options={options}
        role="img"
        aria-label="Top 5 Products by revenue horizontal bar chart"
      />
    </ChartCard>
  )
}
