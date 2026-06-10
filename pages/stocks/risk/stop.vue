<template>
  <div class="risk-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">止损与止盈实战铁律 —— 别让一次错误拖垮账户</h1>
    <p class="page-intro">
      止损不是认输，止盈也不是胆小。止损是把错误关在小房间里，止盈是把账面利润变成真金白银。新手最需要的不是神奇买点，而是清楚知道<strong>错了怎么办、赚了怎么走</strong>。
    </p>

    <ECharts :option="lossChartOption" :height="420" :min-height="360" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>亏损越大，回本难度越夸张。亏 10% 只要涨 11.1% 回本，亏 50% 要涨 100% 才回本。所以止损不是为了好看，是为了不让账户掉进深坑。</p>
    </div>

    <h2 id="stop-loss">一、止损的意义：控制风险，杜绝深套</h2>
    <p>很多人不止损，是因为觉得“只要不卖就不算亏”。但账户里那笔钱已经不能自由使用，心态也被它拖住了。深套最伤人的不是数字，而是让你错过后面的好机会。</p>

    <div class="contrast-grid">
      <div class="contrast-card good">
        <h3>正确理解</h3>
        <p>止损是交易成本，就像开店要交房租。它不舒服，但能让你继续做下一笔生意。</p>
      </div>
      <div class="contrast-card bad">
        <h3>错误理解</h3>
        <p>把止损看成失败，越跌越不服，最后从“短线做错”变成“长期深套”。</p>
      </div>
    </div>

    <h2 id="fixed-stop">二、固定止损模型：5% - 8% 硬性止损</h2>
    <p>新手可以先用最简单的硬规则：买入前就写好止损线，亏损达到 5% - 8%，没有特殊情况就执行。这个规则不完美，但足够帮你避开大多数灾难。</p>

    <table>
      <thead>
        <tr>
          <th>交易类型</th>
          <th>参考止损</th>
          <th>执行方式</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>短线试错</strong></td>
          <td>5%</td>
          <td>跌破就走，不找借口。</td>
        </tr>
        <tr>
          <td><strong>中线波段</strong></td>
          <td>8%</td>
          <td>结合关键均线或平台支撑确认。</td>
        </tr>
        <tr>
          <td><strong>基本面持仓</strong></td>
          <td>逻辑止损 + 价格止损</td>
          <td>业绩变坏、逻辑变坏，比价格波动更重要。</td>
        </tr>
      </tbody>
    </table>

    <h2 id="take-profit">三、止盈逻辑：分批止盈，落袋为安</h2>
    <p>止盈的核心不是卖在最高点，而是在行情还好时把一部分利润拿走。普通人很难精准逃顶，所以更适合分批止盈。</p>

    <div class="step-list">
      <div class="step-item">
        <span>1</span>
        <p><strong>涨 10% - 15%：</strong>先卖出 1/3，收回一部分利润，心态会稳很多。</p>
      </div>
      <div class="step-item">
        <span>2</span>
        <p><strong>继续上涨：</strong>再按压力位、放量滞涨或均线跌破分批卖。</p>
      </div>
      <div class="step-item">
        <span>3</span>
        <p><strong>留少量尾仓：</strong>如果趋势特别强，可以留一点跟随，不影响大局。</p>
      </div>
    </div>

    <ECharts :option="profitChartOption" :height="360" :min-height="320" />

    <h2 id="dont-do">四、杜绝摊薄成本、报复性交易</h2>
    <p>摊薄成本和报复性交易，都是亏损后情绪失控的表现。它们看起来像是在“努力回本”，本质上是在用更大的风险掩盖上一次错误。</p>

    <div class="callout-warning">
      <strong>两条硬纪律</strong>
      <p>第一，亏损加仓必须有新的证据，不能只因为成本低了。第二，刚止损后不要马上追另一只票，至少停下来复盘 10 分钟。</p>
    </div>

    <div class="summary-box">
      <p><strong>这一节记一句话：</strong>止损让你少亏，止盈让你真赚。只要不深套，你永远还有下一局。</p>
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
  { id: 'title', title: '止损止盈铁律', level: 1 },
  { id: 'stop-loss', title: '止损意义', level: 2 },
  { id: 'fixed-stop', title: '固定止损模型', level: 2 },
  { id: 'take-profit', title: '分批止盈', level: 2 },
  { id: 'dont-do', title: '不要情绪交易', level: 2 },
]

function chartBase() {
  return {
    textColor: isDark.value ? '#cbd5e1' : '#334155',
    muted: isDark.value ? '#64748b' : '#94a3b8',
    gridColor: isDark.value ? '#1e293b' : '#e2e8f0',
    bg: isDark.value ? 'rgba(15,23,42,0.96)' : 'rgba(255,255,255,0.96)',
  }
}

const lossChartOption = computed(() => {
  const { textColor, muted, gridColor, bg } = chartBase()

  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any[]) => {
        const item = params[0]
        return `${item.axisValue}<br/>${item.marker}回本需要上涨: ${item.value}%`
      },
    },
    grid: { left: '8%', right: '4%', top: '10%', bottom: '14%' },
    xAxis: {
      type: 'category',
      data: ['亏5%', '亏8%', '亏10%', '亏20%', '亏30%', '亏50%'],
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#334155' } },
      axisLabel: { color: muted, fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: gridColor } },
      axisLabel: { color: muted, fontSize: 11, formatter: '{value}%' },
    },
    series: [
      {
        type: 'bar',
        name: '回本需要上涨',
        data: [5.3, 8.7, 11.1, 25, 42.9, 100],
        barWidth: '46%',
        itemStyle: {
          color: (params: { value: number }) => params.value <= 11.1 ? '#f5b82e' : '#22c55e',
          borderRadius: [6, 6, 0, 0],
        },
        label: { show: true, position: 'top', color: textColor, formatter: '{c}%' },
      },
    ],
  }
})

const profitChartOption = computed(() => {
  const { textColor, muted, gridColor, bg } = chartBase()

  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    legend: {
      data: ['股价走势', '剩余仓位'],
      top: 4,
      textStyle: { color: muted, fontSize: 11 },
    },
    grid: { left: '8%', right: '8%', top: '16%', bottom: '12%' },
    xAxis: {
      type: 'category',
      data: ['买入', '+10%', '+18%', '+25%', '回落'],
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#334155' } },
      axisLabel: { color: muted, fontSize: 11 },
    },
    yAxis: [
      {
        type: 'value',
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { lineStyle: { color: gridColor } },
        axisLabel: { color: muted, fontSize: 11 },
      },
      {
        type: 'value',
        max: 100,
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { color: muted, fontSize: 11, formatter: '{value}%' },
      },
    ],
    series: [
      {
        name: '股价走势',
        type: 'line',
        data: [100, 110, 118, 125, 112],
        smooth: true,
        symbolSize: 7,
        lineStyle: { color: '#ef4444', width: 3 },
        itemStyle: { color: '#ef4444' },
      },
      {
        name: '剩余仓位',
        type: 'bar',
        yAxisIndex: 1,
        data: [100, 67, 40, 20, 20],
        itemStyle: { color: '#f5b82e', borderRadius: [6, 6, 0, 0] },
      },
    ],
  }
})
</script>

<style scoped>
.risk-page { max-width: 880px; }
.page-intro { font-size: 1.05rem; line-height: 1.9; color: var(--vp-c-text-2); margin-bottom: 2rem; }
h2 { font-size: 1.5rem; font-weight: 700; margin-top: 2.5rem; margin-bottom: 0.75rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--vp-c-border); }
h3 { font-size: 1.08rem; font-weight: 700; margin: 0 0 0.5rem; }
p { line-height: 1.85; color: var(--vp-c-text-2); margin-bottom: 1rem; }
.contrast-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1.25rem 0; }
.contrast-card,
.summary-box {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
}
.contrast-card.good { border-left: 3px solid #f5b82e; }
.contrast-card.bad { border-left: 3px solid #22c55e; }
.contrast-card p,
.summary-box p { margin: 0; }
.step-list { display: flex; flex-direction: column; gap: 0.75rem; margin: 1.25rem 0; }
.step-item {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  padding: 1rem 1.25rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
}
.step-item span {
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 800;
}
.step-item p { margin: 0; }
.summary-box { border: 2px solid var(--vp-c-brand-1); margin-top: 1.5rem; }
@media (max-width: 760px) {
  .contrast-grid { grid-template-columns: 1fr; }
}
</style>
