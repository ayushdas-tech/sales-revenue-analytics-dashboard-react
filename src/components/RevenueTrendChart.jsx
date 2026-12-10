import { useMemo } from 'react'
import { Line } from 'react-chartjs-2'
import ChartCard from './ChartCard'
import { formatCompactInr } from '../utils/chartSetup'
import { formatCurrency } from '../utils/formatters'

/**
 * Line chart displaying monthly revenue trends from Jan to Aug 2026.
 * Memoizing `chartData` prevents Chart.js from redrawing unnecessarily on unrelated UI updates.
 */
export default function RevenueTrendChart({ data }) {
  const chartData = useMemo(
    () => ({
      labels: data.map((item) => item.label),
      datasets: [
        {
          label: 'Revenue (INR)',
          data: data.map((item) => item.revenue),
          borderColor: '#2563eb',
          backgroundColor: 'rgba(37, 99, 235, 0.12)',
          borderWidth: 2.5,
          pointBackgroundColor: '#2563eb',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
          fill: true,
          tension: 0.35,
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
            label: (ctx) => `Revenue: ${formatCurrency(ctx.parsed.y)}`,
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
      title="Monthly Revenue"
      subtitle="Revenue trend across months"
      isEmpty={data.length === 0}
    >
      <Line
        data={chartData}
        options={options}
        role="img"
        aria-label="Monthly Revenue line chart"
      />
    </ChartCard>
  )
}
