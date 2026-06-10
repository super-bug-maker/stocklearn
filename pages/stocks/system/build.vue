<template>
  <div class="system-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">完整交易系统搭建 —— 让每一笔交易都有章法</h1>
    <p class="page-intro">
      真正稳定赚钱的人，不是每次都猜得准，而是每次都知道自己在做什么。交易系统就是一套“遇到什么情况，就怎么处理”的规则。它帮你把选股、买入、卖出、仓位和心态串起来，避免今天靠感觉、明天靠消息、后天靠冲动。
    </p>

    <ECharts :option="systemChartOption" :height="430" :min-height="370" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>完整交易系统不是只有买点。选股决定你买什么，入场决定什么时候买，出场决定错了怎么走、对了怎么收，仓位决定亏损能不能承受，心态决定你能不能执行。</p>
    </div>

    <h2 id="stock-picking">一、选股系统：基本面筛选 + 技术面择时</h2>
    <p>选股不要只看故事，也不要只看 K 线。基本面负责排雷和筛公司，技术面负责找更合适的进场位置。简单说：<strong>先选好池子，再等好位置</strong>。</p>

    <div class="logic-grid">
      <div class="logic-card">
        <span class="logic-num">基本面</span>
        <h3>先判断值不值得跟踪</h3>
        <p>看行业、财报、ROE、现金流、负债、估值。目的是避开烂公司和明显透支的股票。</p>
      </div>
      <div class="logic-card">
        <span class="logic-num">技术面</span>
        <h3>再判断适不适合买</h3>
        <p>看趋势、均线、成交量、支撑压力。目的是别在高位冲动接盘。</p>
      </div>
    </div>

    <h2 id="entry">二、入场系统：精准买点条件</h2>
    <p>买点不是“我感觉要涨”，而是一组明确条件。条件越清楚，交易越不容易变形。新手可以先把买点写成清单，满足再买，不满足就等。</p>

    <div class="check-box">
      <h3>入场前 5 个条件</h3>
      <ol>
        <li>股票在自己的观察池里，不是临时刷到的热点。</li>
        <li>大盘环境不差，至少不是明显单边下跌。</li>
        <li>股价靠近计划买点，比如支撑位、回踩均线或突破后回确认。</li>
        <li>成交量配合，没有明显放量滞涨或破位杀跌。</li>
        <li>买入前已经写好止损线和第一止盈位置。</li>
      </ol>
    </div>

    <h2 id="exit">三、出场系统：止损、止盈、离场条件</h2>
    <p>会买只是开始，会卖才是结果。出场系统要同时处理三件事：看错了止损，做对了止盈，逻辑变了离场。</p>

    <table>
      <thead>
        <tr>
          <th>出场类型</th>
          <th>触发条件</th>
          <th>执行原则</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>止损</strong></td>
          <td>跌破买入前写好的价格线，或亏损达到 5% - 8%。</td>
          <td>先出来，别把短线错误熬成深套。</td>
        </tr>
        <tr>
          <td><strong>止盈</strong></td>
          <td>达到目标涨幅、压力位，或出现放量滞涨。</td>
          <td>分批卖，不指望卖在最高点。</td>
        </tr>
        <tr>
          <td><strong>逻辑离场</strong></td>
          <td>业绩变差、行业逻辑变坏、趋势明显破坏。</td>
          <td>买入理由没了，股票就不该继续留。</td>
        </tr>
      </tbody>
    </table>

    <h2 id="position-mindset">四、仓位系统与心态系统</h2>
    <p>仓位系统管风险，心态系统管执行。很多人不是不知道规则，而是满仓以后怕，亏损以后急，赚钱以后飘，最后把规则全忘了。</p>

    <ECharts :option="balanceChartOption" :height="360" :min-height="320" />

    <div class="rule-grid">
      <div class="rule-card">
        <span class="rule-num">仓位</span>
        <h3>动态调节</h3>
        <p>牛市提高仓位，震荡市半仓以内，熊市以现金为主。单票不要让账户命运被一只股票绑架。</p>
      </div>
      <div class="rule-card">
        <span class="rule-num">心态</span>
        <h3>情绪管控</h3>
        <p>连续亏损先降频，连续盈利不加杠杆。状态不好时少操作，比硬做更成熟。</p>
      </div>
    </div>

    <div class="summary-box">
      <p><strong>这一节记一句话：</strong>系统不是让你永远赚钱，而是让你在赚钱时不乱来，在亏钱时不失控。</p>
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
  { id: 'title', title: '完整交易系统', level: 1 },
  { id: 'stock-picking', title: '选股系统', level: 2 },
  { id: 'entry', title: '入场系统', level: 2 },
  { id: 'exit', title: '出场系统', level: 2 },
  { id: 'position-mindset', title: '仓位与心态', level: 2 },
]

function chartBase() {
  return {
    textColor: isDark.value ? '#cbd5e1' : '#334155',
    muted: isDark.value ? '#64748b' : '#94a3b8',
    gridColor: isDark.value ? '#1e293b' : '#e2e8f0',
    bg: isDark.value ? 'rgba(15,23,42,0.96)' : 'rgba(255,255,255,0.96)',
  }
}

const systemChartOption = computed(() => {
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
        symbolSize: 88,
        label: { show: true, color: textColor, fontSize: 12, formatter: '{b}' },
        edgeSymbol: ['none', 'arrow'],
        edgeSymbolSize: [0, 10],
        lineStyle: { color: muted, width: 2, curveness: 0.12 },
        data: [
          { name: '选股系统', x: 110, y: 165, itemStyle: { color: '#38bdf8' } },
          { name: '入场系统', x: 300, y: 80, itemStyle: { color: '#ef4444' } },
          { name: '出场系统', x: 500, y: 80, itemStyle: { color: '#22c55e' } },
          { name: '仓位系统', x: 690, y: 165, itemStyle: { color: '#f5b82e' } },
          { name: '心态系统', x: 400, y: 290, itemStyle: { color: '#8b5cf6' } },
        ],
        links: [
          { source: '选股系统', target: '入场系统' },
          { source: '入场系统', target: '出场系统' },
          { source: '出场系统', target: '仓位系统' },
          { source: '仓位系统', target: '心态系统' },
          { source: '心态系统', target: '选股系统' },
        ],
      },
    ],
  }
})

const balanceChartOption = computed(() => {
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
      data: ['系统完整度', '情绪干扰'],
      top: 4,
      textStyle: { color: muted, fontSize: 11 },
    },
    grid: { left: '8%', right: '4%', top: '16%', bottom: '12%' },
    xAxis: {
      type: 'category',
      data: ['无规则', '有买点', '有止损', '有仓位', '完整系统'],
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
        name: '系统完整度',
        type: 'bar',
        data: [10, 35, 55, 75, 92],
        itemStyle: { color: '#f5b82e', borderRadius: [6, 6, 0, 0] },
      },
      {
        name: '情绪干扰',
        type: 'line',
        data: [90, 72, 55, 38, 22],
        smooth: true,
        symbolSize: 7,
        lineStyle: { color: '#22c55e', width: 3 },
        itemStyle: { color: '#22c55e' },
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
ol { padding-left: 1.2rem; line-height: 1.8; color: var(--vp-c-text-2); }
li { margin-bottom: 0.35rem; }
.logic-grid,
.rule-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; margin: 1.25rem 0; }
.logic-card,
.check-box,
.rule-card,
.summary-box { background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-border); border-radius: 10px; padding: 1.25rem 1.5rem; }
.logic-num,
.rule-num { display: inline-flex; margin-bottom: 0.65rem; padding: 0.18rem 0.55rem; border-radius: 6px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-size: 0.78rem; font-weight: 800; }
.logic-card p,
.rule-card p,
.summary-box p { margin: 0; }
.check-box { border-left: 3px solid var(--vp-c-brand-1); }
.summary-box { border: 2px solid var(--vp-c-brand-1); margin-top: 1.5rem; }
@media (max-width: 760px) {
  .logic-grid,
  .rule-grid { grid-template-columns: 1fr; }
}
</style>
