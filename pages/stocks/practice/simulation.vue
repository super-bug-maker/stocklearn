<template>
  <div class="practice-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">模拟盘训练体系 —— 先把动作练熟，再拿真钱上场</h1>
    <p class="page-intro">
      模拟盘不是拿来证明自己多会赚钱的，而是用来练动作、练纪律、练复盘。真正有价值的模拟盘训练，重点不是收益率多漂亮，而是你能不能把每一笔交易都按流程做完整。
    </p>

    <ECharts :option="trainingChartOption" :height="420" :min-height="360" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>一套完整交易，至少包含选股、计划、买入、持有、卖出和复盘。模拟盘的核心，就是把这 6 个动作练到不靠心情也能执行。</p>
    </div>

    <h2 id="process">一、模拟盘训练标准流程</h2>
    <p>模拟盘最怕乱点。今天追涨，明天抄底，后天听消息，最后只练出一身坏习惯。正确做法是把每笔交易都当成真实交易来处理。</p>

    <div class="step-list">
      <div class="step-item">
        <span>1</span>
        <p><strong>先写计划：</strong>买什么、为什么买、买多少、跌到哪里走、涨到哪里减仓。</p>
      </div>
      <div class="step-item">
        <span>2</span>
        <p><strong>再执行：</strong>只按计划买卖，不因为盘中一根红 K 线就临时加戏。</p>
      </div>
      <div class="step-item">
        <span>3</span>
        <p><strong>后复盘：</strong>不管赚钱亏钱，都要写清楚是判断对了，还是运气碰上了。</p>
      </div>
    </div>

    <h2 id="fifty-trades">二、50 笔必做完整交易训练</h2>
    <p>新手别急着上实盘。先用模拟盘做满 50 笔完整训练，目标不是翻倍，而是看自己能不能稳定遵守规则。50 笔之后，你会非常清楚自己最容易在哪个环节犯错。</p>

    <table>
      <thead>
        <tr>
          <th>训练阶段</th>
          <th>交易数量</th>
          <th>训练重点</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>第 1 阶段</strong></td>
          <td>前 10 笔</td>
          <td>练会写买入理由和止损线。</td>
        </tr>
        <tr>
          <td><strong>第 2 阶段</strong></td>
          <td>第 11 - 30 笔</td>
          <td>练仓位控制和不随便加仓。</td>
        </tr>
        <tr>
          <td><strong>第 3 阶段</strong></td>
          <td>第 31 - 50 笔</td>
          <td>练分批止盈、纪律执行和复盘总结。</td>
        </tr>
      </tbody>
    </table>

    <ECharts :option="scoreChartOption" :height="360" :min-height="320" />

    <h2 id="mistakes">三、模拟盘常见误区</h2>
    <p>模拟盘最容易出现一个问题：因为不是真钱，所以人会变大胆，甚至比实盘更激进。这样练出来的不是能力，而是错觉。</p>

    <div class="warning-grid">
      <div class="warning-card">
        <h3>把模拟盘当游戏</h3>
        <p>随手满仓、追涨杀跌、今天买明天卖，这些动作在实盘里会直接伤本金。</p>
      </div>
      <div class="warning-card">
        <h3>只看收益率</h3>
        <p>短期赚很多不代表方法对，可能只是刚好撞上行情。要看过程是否可重复。</p>
      </div>
      <div class="warning-card">
        <h3>不写复盘</h3>
        <p>不复盘就不知道自己为什么赢、为什么输，下一次还是靠感觉。</p>
      </div>
    </div>

    <div class="callout-warning">
      <strong>模拟盘合格标准</strong>
      <p>连续 50 笔交易里，至少 80% 有交易计划和复盘记录，单笔亏损能按规则控制住，再考虑小资金实盘。</p>
    </div>

    <div class="summary-box">
      <p><strong>这一节记一句话：</strong>模拟盘不是练胆量，是练流程。流程不稳定，真钱上场只会把问题放大。</p>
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
  { id: 'title', title: '模拟盘训练体系', level: 1 },
  { id: 'process', title: '标准流程', level: 2 },
  { id: 'fifty-trades', title: '50 笔训练', level: 2 },
  { id: 'mistakes', title: '常见误区', level: 2 },
]

function chartBase() {
  return {
    textColor: isDark.value ? '#cbd5e1' : '#334155',
    muted: isDark.value ? '#64748b' : '#94a3b8',
    gridColor: isDark.value ? '#1e293b' : '#e2e8f0',
    bg: isDark.value ? 'rgba(15,23,42,0.96)' : 'rgba(255,255,255,0.96)',
  }
}

const trainingChartOption = computed(() => {
  const { textColor, muted, bg } = chartBase()

  return {
    tooltip: {
      trigger: 'item',
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    series: [
      {
        type: 'graph',
        layout: 'none',
        roam: false,
        symbolSize: 72,
        label: { show: true, color: textColor, fontSize: 12, formatter: '{b}' },
        edgeSymbol: ['none', 'arrow'],
        edgeSymbolSize: [0, 10],
        lineStyle: { color: muted, width: 2, curveness: 0.08 },
        data: [
          { name: '选股', x: 80, y: 160, itemStyle: { color: '#38bdf8' } },
          { name: '计划', x: 220, y: 80, itemStyle: { color: '#f5b82e' } },
          { name: '买入', x: 360, y: 160, itemStyle: { color: '#ef4444' } },
          { name: '持有', x: 500, y: 80, itemStyle: { color: '#8b5cf6' } },
          { name: '卖出', x: 640, y: 160, itemStyle: { color: '#22c55e' } },
          { name: '复盘', x: 360, y: 280, itemStyle: { color: '#f97316' } },
        ],
        links: [
          { source: '选股', target: '计划' },
          { source: '计划', target: '买入' },
          { source: '买入', target: '持有' },
          { source: '持有', target: '卖出' },
          { source: '卖出', target: '复盘' },
          { source: '复盘', target: '选股' },
        ],
      },
    ],
  }
})

const scoreChartOption = computed(() => {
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
    legend: {
      data: ['流程完成度', '纪律执行分'],
      top: 4,
      textStyle: { color: muted, fontSize: 11 },
    },
    grid: { left: '8%', right: '4%', top: '16%', bottom: '12%' },
    xAxis: {
      type: 'category',
      data: ['前10笔', '第11-30笔', '第31-50笔'],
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
      axisLabel: { color: muted, fontSize: 11, formatter: '{value}' },
    },
    series: [
      {
        name: '流程完成度',
        type: 'bar',
        data: [55, 78, 90],
        itemStyle: { color: '#f5b82e', borderRadius: [6, 6, 0, 0] },
      },
      {
        name: '纪律执行分',
        type: 'line',
        data: [48, 70, 86],
        smooth: true,
        symbolSize: 7,
        lineStyle: { color: '#38bdf8', width: 3 },
        itemStyle: { color: '#38bdf8' },
      },
    ],
  }
})
</script>

<style scoped>
.practice-page { max-width: 880px; }
.page-intro { font-size: 1.05rem; line-height: 1.9; color: var(--vp-c-text-2); margin-bottom: 2rem; }
h2 { font-size: 1.5rem; font-weight: 700; margin-top: 2.5rem; margin-bottom: 0.75rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--vp-c-border); }
h3 { font-size: 1.08rem; font-weight: 700; margin: 0 0 0.5rem; }
p { line-height: 1.85; color: var(--vp-c-text-2); margin-bottom: 1rem; }
.step-list { display: flex; flex-direction: column; gap: 0.75rem; margin: 1.25rem 0; }
.step-item { display: flex; gap: 1rem; align-items: flex-start; padding: 1rem 1.25rem; background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-border); border-radius: 10px; }
.step-item span { flex: 0 0 auto; width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center; border-radius: 6px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-weight: 800; }
.step-item p { margin: 0; }
.warning-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin: 1.25rem 0; }
.warning-card,
.summary-box { background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-border); border-radius: 10px; padding: 1.25rem 1.5rem; }
.warning-card { border-left: 3px solid #22c55e; }
.warning-card p,
.summary-box p { margin: 0; }
.summary-box { border: 2px solid var(--vp-c-brand-1); margin-top: 1.5rem; }
@media (max-width: 760px) {
  .warning-grid { grid-template-columns: 1fr; }
}
</style>
