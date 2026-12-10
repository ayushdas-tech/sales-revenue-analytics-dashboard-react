import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  RadialLinearScale,
  Title,
  Tooltip,
} from 'chart.js'

/**
 * Chart.js v4 is tree-shakeable, so we explicitly register only the scales,
 * elements, and plugins our 6 charts use. Registering them once here avoids
 * duplicating ChartJS.register(...) calls inside every chart component.
 */
ChartJS.register(
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
)

// Accessible, high-contrast palette shared consistently across charts
export const CHART_PALETTE = [
  '#2563eb', // Royal Blue
  '#0d9488', // Teal
  '#7c3aed', // Violet
  '#d97706', // Amber
  '#e11d48', // Rose
  '#0891b2', // Cyan
]

export const CHART_PALETTE_ALPHA = [
  'rgba(37, 99, 235, 0.78)',
  'rgba(13, 148, 136, 0.78)',
  'rgba(124, 58, 237, 0.78)',
  'rgba(217, 119, 6, 0.78)',
  'rgba(225, 29, 72, 0.78)',
  'rgba(8, 145, 178, 0.78)',
]

/**
 * Formats compact INR labels for chart axes (e.g., ₹2.5L, ₹50K)
 * so Y/X axis ticks remain readable even on narrow mobile screens.
 */
export function formatCompactInr(value) {
  const num = Number(value) || 0
  if (num >= 10000000) return `₹${(num / 10000000).toFixed(1)}Cr`
  if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`
  if (num >= 1000) return `₹${(num / 1000).toFixed(0)}K`
  return `₹${num}`
}
