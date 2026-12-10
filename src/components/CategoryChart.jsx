import { useMemo } from 'react'
import { Doughnut } from 'react-chartjs-2'
import ChartCard from './ChartCard'
import { CHART_PALETTE } from '../utils/chartSetup'
import { formatCurrency } from '../utils/formatters'

/**
 * Doughnut chart showing revenue share across product categories.
 */
export default function CategoryChart({ data }) {
  const chartData = useMemo(
    () => ({
      labels: data.map((item) => item.category),
      datasets: [
        {
          label: 'Revenue',
          data: data.map((item) => item.revenue),
          backgroundColor: data.map(
            (_, idx) => CHART_PALETTE[idx % CHART_PALETTE.length],
          ),
          borderColor: '#ffffff',
          borderWidth: 2,
          hoverOffset: 6,
        },
      ],
    }),
    [data],
  )

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            boxWidth: 12,
            padding: 14,
          },
        },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.label}: ${formatCurrency(ctx.parsed)}`,
          },
        },
      },
    }),
    [],
  )

  return (
    <ChartCard
      title="Revenue by Category"
      subtitle="Share of gross revenue per category"
      isEmpty={data.length === 0}
    >
      <Doughnut
        data={chartData}
        options={options}
        role="img"
        aria-label="Revenue by Category doughnut chart"
      />
    </ChartCard>
  )
}
