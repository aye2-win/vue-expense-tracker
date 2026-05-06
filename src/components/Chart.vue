<template>
  <div class="bg-white p-6 rounded-xl shadow flex flex-col items-center space-y-3">

    <!-- chart -->
    <div class="w-32 h-32 cursor-pointer">
      <canvas ref="chartRef"></canvas>
    </div>

    <!-- legend -->
    <div class="flex space-x-4 text-sm">
      <div class="flex items-center space-x-1">
        <span class="w-3 h-3 rounded-full bg-green-500"></span>
        <span>Income</span>
      </div>
      <div class="flex items-center space-x-1">
        <span class="w-3 h-3 rounded-full bg-red-500"></span>
        <span>Expense</span>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, watch, onBeforeUnmount } from 'vue'
import { Chart, PieController, ArcElement, Tooltip } from 'chart.js'

Chart.register(PieController, ArcElement, Tooltip)

const props = defineProps({
  income: { type: Number, default: 0 },
  expense: { type: Number, default: 0 }
})

const chartRef = ref(null)
let chart = null

function createChart() {
  if (!chartRef.value) return

  if (chart) chart.destroy()

  chart = new Chart(chartRef.value, {
    type: 'pie',
    data: {
      labels: ['Income', 'Expense'],
      datasets: [{
        data: [0, 0],
        backgroundColor: ['#22c55e', '#ef4444'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false // hide legend
        }
      }
    }
  })
}

function updateChart() {
  if (!chart) return

  const income = props.income || 0
  const expense = Math.abs(props.expense || 0)

  chart.data.datasets[0].data =
    income === 0 && expense === 0
      ? [1, 1]
      : [income, expense]

  chart.update()
}

onMounted(() => {
  createChart()
  updateChart()
})

watch(
  () => [props.income, props.expense],
  updateChart
)

onBeforeUnmount(() => {
  if (chart) chart.destroy()
})
</script>
