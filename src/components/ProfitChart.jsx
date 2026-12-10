import { useMemo } from 'react'
import { Bar } from 'react-chartjs-2'
import ChartCard from './ChartCard'
import { CHART_PALETTE_ALPHA, formatCompactInr } from '../utils/chartSetup'
import { formatCurrency } from '../utils/formatters'

/**
 * Bar chart comparing net profit earned by each product category.
 */
export default function ProfitChart({ data }) {
  const chartData = useMemo(
    () => ({
      labels: data.map((item) => item.category),
      datasets: [
        {
          label: 'Profit (INR)',
          data: data.map((item) => item.profit),
          backgroundColor: data.map(
            (_, idx) => CHART_PALETTE_ALPHA[idx % CHART_PALETTE_ALPHA.length],
          ),
          borderRadius: 6,
          maxBarThickness: 48,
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
            label: (ctx) => `Profit: ${formatCurrency(ctx.parsed.y)}`,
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
            callback: (value) => formatCompactInr(value),
          },
        },
      },
    }),
    [],
  )

  return (
    <ChartCard
      title="Profit by Category"
      subtitle="Net profit contribution per category"
      isEmpty={data.length === 0}
    >
      <Bar
        data={chartData}
        options={options}
        role="img"
        aria-label="Profit by Category bar chart"
      />
    </ChartCard>
  )
}
