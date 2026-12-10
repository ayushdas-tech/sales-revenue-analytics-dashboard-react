import { useMemo } from 'react'
import { Bar } from 'react-chartjs-2'
import ChartCard from './ChartCard'
import { formatNumber } from '../utils/formatters'

/**
 * Vertical bar chart showing order volume per month.
 */
export default function OrdersChart({ data }) {
  const chartData = useMemo(
    () => ({
      labels: data.map((item) => item.label),
      datasets: [
        {
          label: 'Orders',
          data: data.map((item) => item.orders),
          backgroundColor: 'rgba(13, 148, 136, 0.82)',
          borderColor: '#0d9488',
          borderWidth: 1,
          borderRadius: 6,
          maxBarThickness: 42,
        },
      ],
    }),
    [data],
  )

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => `Orders: ${formatNumber(ctx.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: {
            precision: 0,
          },
        },
      },
    }),
    [],
  )

  return (
    <ChartCard
      title="Monthly Orders"
      subtitle="Total orders processed each month"
      isEmpty={data.length === 0}
    >
      <Bar
        data={chartData}
        options={options}
        role="img"
        aria-label="Monthly Orders bar chart"
      />
    </ChartCard>
  )
}
