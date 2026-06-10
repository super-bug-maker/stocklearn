<template>
  <div class="system-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">长期复利与财富进阶 —— 慢慢变富，反而最快</h1>
    <p class="page-intro">
      股市里最厉害的不是某一次赚 50%，而是长期少犯大错、持续迭代、让本金稳定滚起来。普通人真正要追求的，不是暴富幻觉，而是年复一年把交易系统变得更稳。
    </p>

    <ECharts :option="compoundChartOption" :height="430" :min-height="370" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>年化 10% - 20% 看起来不夸张，但时间拉长后差距非常明显。复利最怕中途大亏，所以稳定比刺激更重要。</p>
    </div>

    <h2 id="power">一、年化 10% - 20% 复利的可怕力量</h2>
    <p>很多新手嫌 10% 太少，想一年翻倍。但真正难的不是一年赚很多，而是多年不被市场打出局。10 万本金，如果能长期做到年化 15%，20 年后会变成 160 多万；如果中间总是大起大落，结果往往差很多。</p>

    <table>
      <thead>
        <tr>
          <th>年化收益</th>
          <th>10 年后</th>
          <th>20 年后</th>
          <th>核心要求</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>10%</strong></td>
          <td>约 2.6 倍</td>
          <td>约 6.7 倍</td>
          <td>稳健、低回撤、长期坚持。</td>
        </tr>
        <tr>
          <td><strong>15%</strong></td>
          <td>约 4.0 倍</td>
          <td>约 16.4 倍</td>
          <td>有系统、有复盘、有纪律。</td>
        </tr>
        <tr>
          <td><strong>20%</strong></td>
          <td>约 6.2 倍</td>
          <td>约 38.3 倍</td>
          <td>难度很高，必须严格控制大亏。</td>
        </tr>
      </tbody>
    </table>

    <h2 id="iterate">二、如何持续迭代交易系统</h2>
    <p>交易系统不是写好一次就永远不变。市场风格会变，你的资金量、时间、心态也会变。系统需要定期修，但不能天天乱改。</p>

    <ECharts :option="iterationChartOption" :height="380" :min-height="330" />

    <div class="step-list">
      <div class="step-item">
        <span>1</span>
        <p><strong>保留赚钱模式：</strong>连续多次有效、风险可控、自己能执行的模式，逐步提高权重。</p>
      </div>
      <div class="step-item">
        <span>2</span>
        <p><strong>暂停亏钱模式：</strong>连续亏损且原因重复出现，就先停下来，不要边亏边证明自己。</p>
      </div>
      <div class="step-item">
        <span>3</span>
        <p><strong>小范围试验：</strong>新方法先用小仓位测试，别一上来就替换整个系统。</p>
      </div>
    </div>

    <h2 id="practice">三、股市最终的修行：认知、耐心、自律</h2>
    <p>交易越往后，拼的越不是某个指标，而是人的底层能力。认知决定你看不看得懂机会，耐心决定你等不等得到机会，自律决定你能不能按规则做。</p>

    <div class="mind-grid">
      <div class="mind-card">
        <span class="mind-tag">认知</span>
        <h3>知道自己在赚什么钱</h3>
        <p>是赚企业成长的钱、趋势的钱、估值修复的钱，还是只是在赌情绪？先搞清楚钱从哪里来。</p>
      </div>
      <div class="mind-card">
        <span class="mind-tag">耐心</span>
        <h3>不是什么行情都要做</h3>
        <p>看不懂就等，没机会就空仓。市场天天开门，不代表你天天都要交易。</p>
      </div>
      <div class="mind-card">
        <span class="mind-tag">自律</span>
        <h3>规则比感觉更可靠</h3>
        <p>行情越热，越要看仓位；亏损越急，越要看止损。自律就是在情绪最强时还能按计划做。</p>
      </div>
    </div>

    <div class="callout-warning">
      <strong>复利不是只看收益率</strong>
      <p>真正的复利来自稳定系统、长期纪律和避免毁灭性亏损。一次大回撤，可能抹掉很多年努力。</p>
    </div>

    <div class="summary-box">
      <p><strong>这一节记一句话：</strong>从会炒股到会稳定赚钱，中间隔着一套系统，也隔着认知、耐心和自律。</p>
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
  { id: 'title', title: '长期复利', level: 1 },
  { id: 'power', title: '复利力量', level: 2 },
  { id: 'iterate', title: '迭代系统', level: 2 },
  { id: 'practice', title: '最终修行', level: 2 },
]

function chartBase() {
  return {
    textColor: isDark.value ? '#cbd5e1' : '#334155',
    muted: isDark.value ? '#64748b' : '#94a3b8',
    gridColor: isDark.value ? '#1e293b' : '#e2e8f0',
    bg: isDark.value ? 'rgba(15,23,42,0.96)' : 'rgba(255,255,255,0.96)',
  }
}

const compoundChartOption = computed(() => {
  const { textColor, muted, gridColor, bg } = chartBase()
  const years = ['0年', '5年', '10年', '15年', '20年']

  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any[]) => {
        const lines = params.map(item => `${item.marker}${item.seriesName}: ${item.value}万`)
        return [params[0]?.axisValue ?? '', ...lines].join('<br/>')
      },
    },
    legend: {
      data: ['年化10%', '年化15%', '年化20%'],
      top: 4,
      textStyle: { color: muted, fontSize: 11 },
    },
    grid: { left: '8%', right: '4%', top: '16%', bottom: '12%' },
    xAxis: {
      type: 'category',
      data: years,
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#334155' } },
      axisLabel: { color: muted, fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: gridColor } },
      axisLabel: { color: muted, fontSize: 11, formatter: '{value}万' },
    },
    series: [
      {
        name: '年化10%',
        type: 'line',
        data: [10, 16.1, 25.9, 41.8, 67.3],
        smooth: true,
        symbolSize: 7,
        lineStyle: { color: '#38bdf8', width: 3 },
        itemStyle: { color: '#38bdf8' },
      },
      {
        name: '年化15%',
        type: 'line',
        data: [10, 20.1, 40.5, 81.4, 163.7],
        smooth: true,
        symbolSize: 7,
        lineStyle: { color: '#f5b82e', width: 3 },
        itemStyle: { color: '#f5b82e' },
      },
      {
        name: '年化20%',
        type: 'line',
        data: [10, 24.9, 61.9, 154.1, 383.4],
        smooth: true,
        symbolSize: 7,
        lineStyle: { color: '#ef4444', width: 3 },
        itemStyle: { color: '#ef4444' },
      },
    ],
  }
})

const iterationChartOption = computed(() => {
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
        symbolSize: 82,
        label: { show: true, color: textColor, fontSize: 12, formatter: '{b}' },
        edgeSymbol: ['none', 'arrow'],
        edgeSymbolSize: [0, 10],
        lineStyle: { color: muted, width: 2, curveness: 0.16 },
        data: [
          { name: '记录', x: 120, y: 170, itemStyle: { color: '#38bdf8' } },
          { name: '复盘', x: 300, y: 80, itemStyle: { color: '#f5b82e' } },
          { name: '提炼规则', x: 520, y: 80, itemStyle: { color: '#ef4444' } },
          { name: '小仓验证', x: 680, y: 170, itemStyle: { color: '#8b5cf6' } },
          { name: '纳入系统', x: 400, y: 290, itemStyle: { color: '#22c55e' } },
        ],
        links: [
          { source: '记录', target: '复盘' },
          { source: '复盘', target: '提炼规则' },
          { source: '提炼规则', target: '小仓验证' },
          { source: '小仓验证', target: '纳入系统' },
          { source: '纳入系统', target: '记录' },
        ],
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
.step-list { display: flex; flex-direction: column; gap: 0.75rem; margin: 1.25rem 0; }
.step-item { display: flex; gap: 1rem; align-items: flex-start; padding: 1rem 1.25rem; background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-border); border-radius: 10px; }
.step-item span { flex: 0 0 auto; width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center; border-radius: 6px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-weight: 800; }
.step-item p { margin: 0; }
.mind-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin: 1.25rem 0; }
.mind-card,
.summary-box { background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-border); border-radius: 10px; padding: 1.25rem 1.5rem; }
.mind-tag { display: inline-flex; margin-bottom: 0.65rem; padding: 0.18rem 0.55rem; border-radius: 6px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-size: 0.78rem; font-weight: 800; }
.mind-card p,
.summary-box p { margin: 0; }
.summary-box { border: 2px solid var(--vp-c-brand-1); margin-top: 1.5rem; }
@media (max-width: 760px) {
  .mind-grid { grid-template-columns: 1fr; }
}
</style>
