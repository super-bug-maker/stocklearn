<template>
  <div :class="{ dark: isDark }">
    <!-- Standalone Header -->
    <header class="home-header">
      <div class="home-header-inner">
        <NuxtLink to="/" class="home-header-logo">
          <span class="home-header-logo-icon">S</span>
          StockLearn
        </NuxtLink>

        <div class="home-header-actions">
          <nav class="home-header-nav">
            <NuxtLink to="/futures/">期货知识</NuxtLink>
            <NuxtLink to="/stocks/">股票知识</NuxtLink>
          </nav>
          <button class="home-header-theme-btn" @click="toggleTheme" :aria-label="isDark ? '切换到亮色模式' : '切换到暗色模式'">
            {{ isDark ? '☀' : '☾' }}
          </button>
        </div>
      </div>
    </header>

    <!-- Hero -->
    <section class="home-hero">
      <div class="hero-bg-glow hero-bg-glow--top" />
      <div class="hero-bg-glow hero-bg-glow--left" />
      <div class="hero-bg-glow hero-bg-glow--right" />

      <div class="hero-badge">
        <span class="hero-badge-dot" />
        零基础系统学习
      </div>

      <h1 class="hero-title">
        <span class="hero-title-gradient">读懂K线图</span><br />
        掌握交易核心指标
      </h1>

      <p class="hero-subtitle">
        通过可视化图表与交互式讲解，系统学习股票交易基础知识。<br />从 K 线、成交量到 MACD、RSI，每一步都清晰易懂。
      </p>

      <div class="hero-actions">
        <NuxtLink to="/stocks/" class="btn-hero-primary">
          开始学习
          <span class="hero-arrow">→</span>
        </NuxtLink>
        <a href="#features" class="btn-hero-secondary">
          了解更多
          <span class="hero-arrow">↓</span>
        </a>
      </div>

      <div class="hero-stats">
        <div class="hero-stat">
          <div class="hero-stat-value">14+</div>
          <div class="hero-stat-label">系统课程</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-value">K线</div>
          <div class="hero-stat-label">核心基础</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-value">5大</div>
          <div class="hero-stat-label">技术指标</div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="home-features">
      <div class="home-section-header scroll-reveal">
        <div class="home-section-label">课程涵盖</div>
        <h2 class="home-section-title">系统化学习路径</h2>
        <p class="home-section-desc">从基础概念到实战策略，循序渐进掌握股票交易核心知识</p>
      </div>

      <div class="home-feature-grid" ref="featureGrid">
        <div class="home-feature-card" v-for="(card, i) in featureCards" :key="i">
          <div class="home-feature-icon" v-html="card.icon" />
          <h3>{{ card.title }}</h3>
          <p>{{ card.desc }}</p>
        </div>
      </div>
    </section>

    <!-- K-line Preview -->
    <section class="home-kline">
      <div class="home-section-header scroll-reveal">
        <div class="home-section-label">交互预览</div>
        <h2 class="home-section-title">K 线图预览</h2>
        <p class="home-section-desc">真实的 K 线图表，配合成交量展示，提前感受学习内容</p>
      </div>

      <div class="home-kline-card scroll-reveal">
        <div class="kline-window-bar">
          <span class="kline-dot kline-dot--red" />
          <span class="kline-dot kline-dot--yellow" />
          <span class="kline-dot kline-dot--green" />
          <span class="kline-window-title">AAPL · 日K</span>
        </div>
        <ECharts :option="heroOption" :height="380" />
      </div>
    </section>

    <!-- Footer -->
    <footer class="home-footer">
      <p>StockLearn · 股票交易学习平台</p>
      <p>纯静态学习站点 · 数据仅供教育参考，不构成投资建议</p>
    </footer>
  </div>
</template>

<script setup>
import { useTheme } from '~/composables/useTheme'
import { generateOHLC, commonAxis, candlestickSeries, volumeBarSeries } from '~/utils/chartData'

definePageMeta({ layout: false })

const { isDark, toggleTheme } = useTheme()

const featureGrid = ref(null)

// Feature cards data with SVG icons
const featureCards = [
  {
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="2" y1="7" x2="22" y2="7"/><rect x="5" y="9" width="3" height="4" rx="0.5"/><rect x="10" y="9" width="3" height="4" rx="0.5"/><rect x="15" y="9" width="3" height="4" rx="0.5"/></svg>`,
    title: 'K线基础',
    desc: '理解阳线、阴线、上下影线的含义，学会阅读单根 K 线及组合形态所传递的多空信号。',
  },
  {
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="3" y2="2"/><line x1="3" y1="16" x2="8" y2="16"/><line x1="3" y1="11" x2="13" y2="11"/><line x1="3" y1="6" x2="18" y2="6"/><line x1="3" y1="2" x2="21" y2="2"/><rect x="7" y="14" width="3" height="2" rx="0.5"/><rect x="12" y="9" width="3" height="2" rx="0.5"/><rect x="17" y="4" width="3" height="2" rx="0.5"/></svg>`,
    title: '成交量分析',
    desc: '掌握量价关系，理解放量上涨、缩量下跌等经典形态背后的市场心理与资金动向。',
  },
  {
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    title: '技术指标',
    desc: '深入学习 MACD、RSI、KDJ、布林带等主流指标的计算原理与实战应用场景。',
  },
  {
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    title: '交易策略',
    desc: '学习如何结合多种指标制定交易策略，识别买卖信号，管理仓位与风险控制。',
  },
  {
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    title: '实战案例',
    desc: '通过真实股票的历史走势，复盘经典战法，将理论知识转化为实际分析能力。',
  },
  {
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    title: '期货扩展',
    desc: '后续将扩展期货交易知识，涵盖商品期货、股指期货等衍生品的基础与实战。',
  },
]

// Chart data
const data = generateOHLC(80, 185, 6)

const heroOption = {
  tooltip: { trigger: 'axis', axisPointer: { type: 'cross' } },
  grid: [
    { left: '8%', right: '3%', top: '5%', height: '65%' },
    { left: '8%', right: '3%', top: '78%', height: '18%' },
  ],
  xAxis: [
    { ...commonAxis(data.dates).xAxis, axisLabel: { show: false }, gridIndex: 0 },
    { ...commonAxis(data.dates).xAxis, axisLabel: { show: false }, gridIndex: 1 },
  ],
  yAxis: [
    { ...commonAxis(data.dates).yAxis, gridIndex: 0 },
    { ...commonAxis(data.dates).yAxis, axisLabel: { show: false }, gridIndex: 1 },
  ],
  series: [
    { ...candlestickSeries(data.ohlc), xAxisIndex: 0, yAxisIndex: 0 },
    { ...volumeBarSeries(data.volumes, data.ohlc), xAxisIndex: 1, yAxisIndex: 1 },
  ],
}

// Scroll reveal with IntersectionObserver
onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
        }
      })
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  )

  // Observe feature cards
  if (featureGrid.value) {
    featureGrid.value.querySelectorAll('.home-feature-card').forEach((el) => {
      observer.observe(el)
    })
  }

  // Observe scroll-reveal elements
  document.querySelectorAll('.scroll-reveal').forEach((el) => {
    observer.observe(el)
  })
})

useHead({
  title: 'StockLearn - 股票交易学习平台',
})
</script>
