import { useMemo } from 'react'
import { PolarArea } from 'react-chartjs-2'
import ChartCard from './ChartCard'
import { CHART_PALETTE_ALPHA } from '../utils/chartSetup'
import { formatCurrency } from '../utils/formatters'

/**
 * Polar area chart visualizing regional revenue distribution across India.
 */
export default function RegionChart({ data }) {
  const chartData = useMemo(
    () => ({
      labels: data.map((item) => item.region),
      datasets: [
        {
          label: 'Revenue',
          data: data.map((item) => item.revenue),
          backgroundColor: data.map(
            (_, idx) => CHART_PALETTE_ALPHA[idx % CHART_PALETTE_ALPHA.length],
          ),
          borderColor: '#ffffff',
          borderWidth: 2,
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
        legend: {
          position: 'bottom',
          labels: {
            boxWidth: 12,
            padding: 14,
          },
        },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.label}: ${formatCurrency(ctx.parsed.r)}`,
          },
        },
      },
      scales: {
        r: {
          ticks: { display: false },
        },
      },
    }),
    [],
  )

  return (
    <ChartCard
      title="Revenue by Region"
      subtitle="Regional revenue breakdown"
      isEmpty={data.length === 0}
    >
      <PolarArea
        data={chartData}
        options={options}
        role="img"
        aria-label="Revenue by Region polar area chart"
      />
    </ChartCard>
  )
}
