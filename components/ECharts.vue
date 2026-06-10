<template>
  <div ref="chartRef" class="chart-container" :style="{ height: height + 'px', minHeight: minHeight + 'px' }"></div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount, watch } from 'vue'
import * as echarts from 'echarts'

const props = withDefaults(defineProps<{
  option: any
  height?: number
  minHeight?: number
  theme?: 'dark' | 'light'
  zoom?: boolean
}>(), {
  height: 400,
  minHeight: 400,
  theme: 'dark',
  zoom: false,
})

const chartRef = ref<HTMLElement>()
let chartInstance: echarts.ECharts | null = null

const zoomSliderHeight = 22
const zoomSliderBottom = 12
const zoomGridBottom = 84

const darkTheme = {
  backgroundColor: 'transparent',
  textStyle: { color: '#94a3b8' },
}

const isDarkMode = computed(() => {
  if (typeof document === 'undefined') return props.theme === 'dark'
  return document.documentElement.classList.contains('dark')
})

const dataZoomConfig = computed(() => [
  {
    type: 'inside',
    xAxisIndex: [0, 1],
    start: 0,
    end: 100,
    zoomOnMouseWheel: true,
    moveOnMouseMove: true,
    moveOnMouseWheel: false,
  },
  {
    type: 'slider',
    xAxisIndex: [0, 1],
    start: 0,
    end: 100,
    height: zoomSliderHeight,
    bottom: zoomSliderBottom,
    borderColor: isDarkMode.value ? '#334155' : '#cbd5e1',
    backgroundColor: isDarkMode.value ? 'rgba(15,23,42,0.5)' : 'rgba(255,255,255,0.86)',
    dataBackground: {
      lineStyle: { color: isDarkMode.value ? '#334155' : '#cbd5e1' },
      areaStyle: { color: isDarkMode.value ? 'rgba(100,116,139,0.12)' : 'rgba(148,163,184,0.12)' },
    },
    selectedDataBackground: {
      lineStyle: { color: '#f5b82e' },
      areaStyle: { color: isDarkMode.value ? 'rgba(245,184,46,0.1)' : 'rgba(245,184,46,0.16)' },
    },
    fillerColor: isDarkMode.value ? 'rgba(245,184,46,0.12)' : 'rgba(245,184,46,0.18)',
    handleStyle: { color: isDarkMode.value ? '#94a3b8' : '#64748b' },
    textStyle: { color: isDarkMode.value ? '#64748b' : '#475569', fontSize: 10 },
  },
])

function toPercent(value: unknown) {
  if (typeof value !== 'string' || !value.endsWith('%')) return null
  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) ? parsed : null
}

function toPixelBottom(value: unknown) {
  if (typeof value === 'number') return value

  const percent = toPercent(value)
  if (percent === null) return null

  return (props.height * percent) / 100
}

function ensureZoomBottom(grid: any) {
  const nextGrid = { ...grid }
  const currentBottom = toPixelBottom(nextGrid.bottom)

  if (currentBottom === null || currentBottom < zoomGridBottom) {
    nextGrid.bottom = zoomGridBottom
  }

  return nextGrid
}

function withZoomGridPadding(grid: any) {
  if (!grid) {
    return { bottom: zoomGridBottom }
  }

  if (Array.isArray(grid)) {
    const grids = grid.map(item => ({ ...item }))
    const lastGrid = grids[grids.length - 1]
    if (!lastGrid) return grids

    const currentBottom = toPixelBottom(lastGrid.bottom)
    if (currentBottom === null || currentBottom < zoomGridBottom) {
      const top = toPercent(lastGrid.top)
      const height = toPercent(lastGrid.height)
      const reservedPercent = Math.ceil((zoomGridBottom / props.height) * 100)

      if (top !== null && height !== null && top + height > 100 - reservedPercent) {
        lastGrid.height = `${Math.max(8, 100 - reservedPercent - top)}%`
      } else {
        lastGrid.bottom = zoomGridBottom
      }
    }

    return grids
  }

  return ensureZoomBottom(grid)
}

function buildOption(base: any) {
  const opt = { ...base, ...darkTheme }
  if (props.zoom) {
    opt.grid = withZoomGridPadding(base.grid)
    opt.dataZoom = dataZoomConfig.value.map(item => ({ ...item }))
  }
  return opt
}

function initChart() {
  if (!chartRef.value) return
  if (chartInstance) {
    chartInstance.dispose()
  }
  chartInstance = echarts.init(chartRef.value, props.theme)
  chartInstance.setOption(buildOption(props.option))
}

function handleResize() {
  chartInstance?.resize()
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  chartInstance?.dispose()
})

watch(() => props.option, () => {
  if (chartInstance) {
    chartInstance.setOption(buildOption(props.option), true)
  }
}, { deep: true })
</script>
