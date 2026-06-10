<template>
  <div class="risk-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">散户绝对禁忌交易清单 —— 先避坑，再谈赚钱</h1>
    <p class="page-intro">
      新手炒股最该学的，不是“哪里有暴利”，而是“哪些地方别碰”。很多坑看起来很刺激：涨得快、故事大、群里热闹、大神喊单。但对普通人来说，这些地方往往是亏钱最快的入口。
    </p>

    <ECharts :option="tabooChartOption" :height="430" :min-height="370" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>雷达图分数越高，代表越危险。妖股、ST、高位题材、荐股群的共同特点是：波动大、信息不对称、普通人反应慢，赚的时候像运气，亏的时候是真金白银。</p>
    </div>

    <h2 id="stocks">一、不做妖股、次新、ST、高位题材</h2>
    <p>这些股票不是一定不能涨，而是普通人很难驾驭。你看到的是暴涨，别人看到的是筹码、通道、消息、资金优势。你以为自己在坐车，实际可能是在最后一站上车。</p>

    <table>
      <thead>
        <tr>
          <th>类型</th>
          <th>为什么危险</th>
          <th>新手处理</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>妖股</strong></td>
          <td>涨跌极快，情绪退潮时连续大跌很常见。</td>
          <td>看热闹可以，别拿本金练胆。</td>
        </tr>
        <tr>
          <td><strong>次新股</strong></td>
          <td>历史数据少，估值和筹码都不稳定。</td>
          <td>等交易稳定、财报验证后再研究。</td>
        </tr>
        <tr>
          <td><strong>ST 股票</strong></td>
          <td>基本面有明显问题，退市风险高。</td>
          <td>新手直接排除，不赌重组故事。</td>
        </tr>
        <tr>
          <td><strong>高位题材</strong></td>
          <td>故事已经被价格提前炒过，接力风险大。</td>
          <td>错过就错过，不在山顶接盘。</td>
        </tr>
      </tbody>
    </table>

    <h2 id="noise">二、不听荐股、不跟群、不迷信大神</h2>
    <p>真正能稳定赚钱的人，没必要天天拉群催你买。荐股最危险的地方，是它让你跳过自己的判断，把买卖责任交给别人。赚了你会膨胀，亏了你会怨人，但账户亏损只能自己承担。</p>

    <div class="warning-list">
      <div class="warning-item">
        <h3>荐股消息</h3>
        <p>你收到时，可能已经是别人想卖的时候。</p>
      </div>
      <div class="warning-item">
        <h3>群内气氛</h3>
        <p>一群人一起激动，不代表风险消失，只代表情绪更浓。</p>
      </div>
      <div class="warning-item">
        <h3>大神人设</h3>
        <p>只晒盈利、不晒亏损的人，给你的不是系统，是幻觉。</p>
      </div>
    </div>

    <h2 id="frequency">三、不频繁交易，不隔夜赌消息</h2>
    <p>频繁交易会让你不断交手续费、不断被情绪牵着走。隔夜赌消息更危险，因为收盘后你已经不能操作，第二天低开时只能被动承受。</p>

    <ECharts :option="frequencyChartOption" :height="360" :min-height="320" />

    <div class="callout-warning">
      <strong>少交易不是没能力</strong>
      <p>真正成熟的交易，不是每天都要证明自己，而是只在机会和风险都看得清时出手。空仓也是一种仓位，等待也是一种操作。</p>
    </div>

    <h2 id="checklist">四、新手交易前 6 问清单</h2>
    <p>每次下单前，先用这 6 个问题卡一下自己。只要有两个以上答不上来，就先别买。</p>

    <div class="check-box">
      <ol>
        <li>这只股票为什么买？是数据逻辑，还是别人推荐？</li>
        <li>最多亏多少？止损线在哪里？</li>
        <li>如果明天低开 5%，我会怎么处理？</li>
        <li>现在是低位启动、中位震荡，还是高位接力？</li>
        <li>我买的是公司、趋势，还是情绪故事？</li>
        <li>这笔交易会不会让我睡不着？</li>
      </ol>
    </div>

    <div class="summary-box">
      <p><strong>这一节记一句话：</strong>普通人先远离高难度交易。少踩一个大坑，往往比多抓一次短线机会更重要。</p>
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
  { id: 'title', title: '散户禁忌清单', level: 1 },
  { id: 'stocks', title: '高危股票不碰', level: 2 },
  { id: 'noise', title: '远离荐股噪音', level: 2 },
  { id: 'frequency', title: '少做情绪交易', level: 2 },
  { id: 'checklist', title: '下单前清单', level: 2 },
]

function chartBase() {
  return {
    textColor: isDark.value ? '#cbd5e1' : '#334155',
    muted: isDark.value ? '#64748b' : '#94a3b8',
    gridColor: isDark.value ? '#1e293b' : '#e2e8f0',
    bg: isDark.value ? 'rgba(15,23,42,0.96)' : 'rgba(255,255,255,0.96)',
  }
}

const tabooChartOption = computed(() => {
  const { textColor, bg } = chartBase()

  return {
    tooltip: {
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    radar: {
      radius: '62%',
      center: ['50%', '55%'],
      indicator: [
        { name: '波动', max: 100 },
        { name: '信息差', max: 100 },
        { name: '退潮速度', max: 100 },
        { name: '踩雷概率', max: 100 },
        { name: '情绪诱惑', max: 100 },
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
            value: [95, 88, 92, 70, 96],
            name: '妖股/高位题材',
            areaStyle: { color: 'rgba(34,197,94,0.16)' },
            lineStyle: { color: '#22c55e', width: 2.4 },
            itemStyle: { color: '#22c55e' },
          },
          {
            value: [65, 72, 58, 92, 76],
            name: 'ST/问题股',
            areaStyle: { color: 'rgba(239,68,68,0.14)' },
            lineStyle: { color: '#ef4444', width: 2.4 },
            itemStyle: { color: '#ef4444' },
          },
        ],
      },
    ],
  }
})

const frequencyChartOption = computed(() => {
  const { textColor, muted, gridColor, bg } = chartBase()

  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any[]) => {
        const lines = params.map(item => `${item.marker}${item.seriesName}: ${item.value}%`)
        return [params[0]?.axisValue ?? '', ...lines].join('<br/>')
      },
    },
    legend: {
      data: ['冲动交易占比', '计划交易占比'],
      top: 4,
      textStyle: { color: muted, fontSize: 11 },
    },
    grid: { left: '8%', right: '4%', top: '16%', bottom: '12%' },
    xAxis: {
      type: 'category',
      data: ['每天交易', '每周2-3次', '只等计划内机会'],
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
      axisLabel: { color: muted, fontSize: 11, formatter: '{value}%' },
    },
    series: [
      {
        name: '冲动交易占比',
        type: 'bar',
        stack: 'total',
        data: [78, 45, 15],
        itemStyle: { color: '#22c55e', borderRadius: [6, 6, 0, 0] },
      },
      {
        name: '计划交易占比',
        type: 'bar',
        stack: 'total',
        data: [22, 55, 85],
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
ol { padding-left: 1.2rem; line-height: 1.8; color: var(--vp-c-text-2); }
li { margin-bottom: 0.35rem; }
.warning-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin: 1.25rem 0; }
.warning-item,
.check-box,
.summary-box {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
}
.warning-item { border-left: 3px solid #22c55e; }
.warning-item p,
.summary-box p { margin: 0; }
.check-box { border-left: 3px solid var(--vp-c-brand-1); }
.summary-box { border: 2px solid var(--vp-c-brand-1); margin-top: 1.5rem; }
@media (max-width: 760px) {
  .warning-list { grid-template-columns: 1fr; }
}
</style>
