<template>
  <div class="system-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">主流交易流派选择 —— 找到适合自己的赚钱方式</h1>
    <p class="page-intro">
      交易流派没有绝对高低，只有适不适合你。普通人最怕今天学价值投资，明天追热点，后天又定投，最后每套都懂一点，每套都执行不好。先选一种主线，再慢慢打磨。
    </p>

    <ECharts :option="styleRadarOption" :height="430" :min-height="370" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>三种流派各有特点：价值波段更均衡，趋势跟踪更考验执行，ETF 定投更适合没时间盯盘的人。新手不要选最刺激的，要选自己最能坚持的。</p>
    </div>

    <h2 id="value-swing">一、稳健价值波段流：最适合普通人</h2>
    <p>价值波段流的核心是：用基本面选出相对靠谱的公司，用技术面等待合适价格，涨多了分批卖，跌破逻辑就止损。它不追求天天交易，更适合有工作、有生活、不能全天盯盘的人。</p>

    <div class="style-box">
      <h3>这套流派怎么做</h3>
      <ul>
        <li><strong>选股：</strong>行业不差、财报健康、估值不过分贵。</li>
        <li><strong>买点：</strong>回调到支撑位、重要均线附近，或突破后回踩确认。</li>
        <li><strong>卖点：</strong>达到压力位、涨幅过快、基本面逻辑变弱时分批卖。</li>
        <li><strong>节奏：</strong>一笔交易可以持有几周到几个月，不需要每天乱动。</li>
      </ul>
    </div>

    <h2 id="trend">二、趋势跟踪交易流</h2>
    <p>趋势跟踪不猜底，也不怕买得比最低点高。它只做一件事：等趋势真正走出来后顺势跟随，趋势破坏就离场。它的优点是能抓大行情，缺点是假突破会比较多。</p>

    <table>
      <thead>
        <tr>
          <th>核心规则</th>
          <th>大白话解释</th>
          <th>新手注意</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>只做上升趋势</strong></td>
          <td>股价站上关键均线，低点和高点都在抬高。</td>
          <td>别在下跌趋势里幻想反转。</td>
        </tr>
        <tr>
          <td><strong>让利润奔跑</strong></td>
          <td>趋势没坏时不急着全卖。</td>
          <td>可以分批止盈，避免坐过山车。</td>
        </tr>
        <tr>
          <td><strong>破位就走</strong></td>
          <td>趋势跟踪最怕不认错。</td>
          <td>跌破关键线不能硬扛。</td>
        </tr>
      </tbody>
    </table>

    <h2 id="etf">三、ETF 指数定投流：懒人终极盈利方案</h2>
    <p>如果你没时间看盘、不想研究个股、也不想承受个股暴雷，ETF 指数定投是非常适合普通人的方式。它买的是一篮子资产，靠长期经济增长和低位持续投入来赚钱。</p>

    <ECharts :option="fitChartOption" :height="360" :min-height="320" />

    <div class="rule-grid">
      <div class="rule-card">
        <span class="rule-num">适合谁</span>
        <h3>没时间盯盘的人</h3>
        <p>每月固定投入，重点看估值区间和长期纪律，不用天天猜涨跌。</p>
      </div>
      <div class="rule-card">
        <span class="rule-num">怎么做</span>
        <h3>宽基 + 分批</h3>
        <p>优先研究沪深 300、中证 500、创业板等宽基 ETF，低估多投，高估少投或暂停。</p>
      </div>
      <div class="rule-card">
        <span class="rule-num">别乱来</span>
        <h3>别把定投做成追涨</h3>
        <p>定投赚的是长期和纪律，不是今天看到大涨就临时猛买。</p>
      </div>
    </div>

    <div class="summary-box">
      <p><strong>这一节记一句话：</strong>适合普通人的流派，不一定最刺激，但一定要能长期坚持、能控制风险、能持续复盘。</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDark } from '@vueuse/core'

const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: 'light',
})

const outlineData = [
  { id: 'title', title: '交易流派选择', level: 1 },
  { id: 'value-swing', title: '价值波段流', level: 2 },
  { id: 'trend', title: '趋势跟踪流', level: 2 },
  { id: 'etf', title: 'ETF 定投流', level: 2 },
]

function chartBase() {
  return {
    textColor: isDark.value ? '#cbd5e1' : '#334155',
    muted: isDark.value ? '#64748b' : '#94a3b8',
    gridColor: isDark.value ? '#1e293b' : '#e2e8f0',
    bg: isDark.value ? 'rgba(15,23,42,0.96)' : 'rgba(255,255,255,0.96)',
  }
}

const styleRadarOption = computed(() => {
  const { textColor, bg } = chartBase()

  return {
    tooltip: {
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    legend: {
      data: ['价值波段', '趋势跟踪', 'ETF定投'],
      top: 4,
      textStyle: { color: isDark.value ? '#64748b' : '#94a3b8', fontSize: 11 },
    },
    radar: {
      radius: '58%',
      center: ['50%', '58%'],
      indicator: [
        { name: '适合普通人', max: 100 },
        { name: '时间要求低', max: 100 },
        { name: '波动可控', max: 100 },
        { name: '收益弹性', max: 100 },
        { name: '执行难度低', max: 100 },
      ],
      axisName: { color: textColor, fontSize: 12 },
      splitLine: { lineStyle: { color: isDark.value ? '#1e293b' : '#e2e8f0' } },
      splitArea: { areaStyle: { color: ['rgba(148,163,184,0.03)', 'rgba(148,163,184,0.08)'] } },
      axisLine: { lineStyle: { color: isDark.value ? '#334155' : '#cbd5e1' } },
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: [88, 72, 78, 75, 76],
            name: '价值波段',
            areaStyle: { color: 'rgba(245,184,46,0.14)' },
            lineStyle: { color: '#f5b82e', width: 2.4 },
            itemStyle: { color: '#f5b82e' },
          },
          {
            value: [68, 58, 62, 88, 55],
            name: '趋势跟踪',
            areaStyle: { color: 'rgba(239,68,68,0.11)' },
            lineStyle: { color: '#ef4444', width: 2.4 },
            itemStyle: { color: '#ef4444' },
          },
          {
            value: [92, 92, 82, 62, 90],
            name: 'ETF定投',
            areaStyle: { color: 'rgba(56,189,248,0.12)' },
            lineStyle: { color: '#38bdf8', width: 2.4 },
            itemStyle: { color: '#38bdf8' },
          },
        ],
      },
    ],
  }
})

const fitChartOption = computed(() => {
  const { textColor, muted, gridColor, bg } = chartBase()

  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any[]) => {
        const lines = params.map(item => `${item.marker}${item.seriesName}: ${item.value}分`)
        return [params[0]?.axisValue ?? '', ...lines].join('<br/>')
      },
    },
    grid: { left: '8%', right: '4%', top: '10%', bottom: '14%' },
    xAxis: {
      type: 'category',
      data: ['忙碌上班族', '能每晚复盘', '能盘中看盘', '追求省心'],
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#334155' } },
      axisLabel: { color: muted, fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      max: 100,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: gridColor } },
      axisLabel: { color: muted, fontSize: 11 },
    },
    series: [
      {
        name: 'ETF定投适配度',
        type: 'bar',
        data: [92, 78, 58, 96],
        itemStyle: { color: '#38bdf8', borderRadius: [6, 6, 0, 0] },
        label: { show: true, position: 'top', color: textColor },
      },
    ],
  }
})
</script>

<style scoped>
.system-page { max-width: 880px; }
.page-intro { font-size: 1.05rem; line-height: 1.9; color: var(--vp-c-text-2); margin-bottom: 2rem; }
h2 { font-size: 1.5rem; font-weight: 700; margin-top: 2.5rem; margin-bottom: 0.75rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--vp-c-border); }
h3 { font-size: 1.08rem; font-weight: 700; margin: 0 0 0.5rem; }
p { line-height: 1.85; color: var(--vp-c-text-2); margin-bottom: 1rem; }
ul { padding-left: 1.2rem; line-height: 1.8; color: var(--vp-c-text-2); }
li { margin-bottom: 0.35rem; }
.style-box,
.rule-card,
.summary-box { background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-border); border-radius: 10px; padding: 1.25rem 1.5rem; }
.style-box { border-left: 3px solid var(--vp-c-brand-1); margin: 1.25rem 0; }
.rule-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin: 1.25rem 0; }
.rule-num { display: inline-flex; margin-bottom: 0.65rem; padding: 0.18rem 0.55rem; border-radius: 6px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-size: 0.78rem; font-weight: 800; }
.rule-card p,
.summary-box p { margin: 0; }
.summary-box { border: 2px solid var(--vp-c-brand-1); margin-top: 1.5rem; }
@media (max-width: 760px) {
  .rule-grid { grid-template-columns: 1fr; }
}
</style>
