<template>
  <div class="ma-periods-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">均线各周期 —— 5日、10日、60日……每条线都在说什么？</h1>
    <p class="page-intro">
      打开行情软件，你会发现上面有好几条不同颜色的均线——MA5、MA10、MA20、MA60、MA120、MA250……每条线代表不同的时间周期，也代表<strong>不同的资金群体</strong>。搞清楚每条线在替谁说话，均线的威力才能发挥出来。
    </p>

    <!-- K线 + 多周期均线 组合图 -->
    <ECharts :option="periodsChartOption" :height="450" :min-height="400" zoom />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>这张图同时展示了 <strong>K 线 + 6 条不同周期的均线</strong>。仔细观察：<span style="color:#f5b82e;font-weight:bold">MA5（金色）</span>紧紧贴着 K 线，反应最快；<span style="color:#3b82f6;font-weight:bold">MA10（蓝）</span>和 <span style="color:#a855f7;font-weight:bold">MA20（紫）</span>节奏稍慢但趋势感更强；<span style="color:#ef4444;font-weight:bold">MA60（红）</span>是中期趋势的定海神针；<span style="color:#f97316;font-weight:bold">MA120（橙）</span>和 <span style="color:#06b6d4;font-weight:bold">MA250（青）</span>几乎不为短期波动所动，只在趋势发生根本性变化时才会拐头。注意看上涨阶段短期均线在最上面、长期在最下面，下跌阶段则完全反过来。</p>
    </div>

    <!-- 三大家族 -->
    <h2 id="three-families">一、三条均线，三个家族</h2>

    <p>所有均线按时间长短可以分成三类，每一类代表一种"力量"：</p>

    <div class="family-cards">
      <div class="family-card short">
        <div class="family-header">
          <span class="family-icon">⚡</span>
          <h3>短期均线：MA5 / MA10 / MA20</h3>
        </div>
        <p class="family-tagline">灵敏快速，紧跟价格，但容易受骗</p>
        <p>代表<strong>短线交易者</strong>的平均成本。反应最快，也最容易被单日的大涨大跌干扰。适合用来判断<strong>买入时机</strong>和<strong>短期强度</strong>，但不适合单独用来判断大方向。</p>
      </div>
      <div class="family-card mid">
        <div class="family-header">
          <span class="family-icon">🔷</span>
          <h3>中期均线：MA60 / MA120</h3>
        </div>
        <p class="family-tagline">稳定可靠，趋势感最强，实战中最好用</p>
        <p>代表<strong>波段交易者和机构</strong>的平均成本。不会太敏感也不会太迟钝，<strong>是判断中期趋势最常用的工具</strong>。很多职业交易者只看 MA60 决定方向，因为它够稳。</p>
      </div>
      <div class="family-card long">
        <div class="family-header">
          <span class="family-icon">🔵</span>
          <h3>长期均线：MA250</h3>
        </div>
        <p class="family-tagline">牛熊分界线，挪一下说明大格局变了</p>
        <p>代表<strong>长期投资者和主力资金</strong>的平均成本。反应非常慢，一旦拐头，说明市场的根本格局已经变了。MA250 被市场公认为<strong>"年线"</strong>，也是公认的"牛熊分界线"。</p>
      </div>
    </div>

    <!-- 各周期详解 -->
    <h2 id="period-detail">二、每条均线的实战含义</h2>

    <table>
      <thead>
        <tr><th>均线</th><th>俗称</th><th>代表谁</th><th>核心用法</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>MA5</strong></td>
          <td>周线</td>
          <td>超短线客（一周交易者）</td>
          <td>攻击线的"先锋"——股价在 MA5 上方且 MA5 向上，短线强势；跌破 MA5 且 MA5 拐头向下，短线走弱。适合<strong>做 T 和短线进出</strong>。</td>
        </tr>
        <tr>
          <td><strong>MA10</strong></td>
          <td>半月线</td>
          <td>短线交易者</td>
          <td>比 MA5 稳定一些，又不失灵敏。<strong>强势股回调到 MA10 附近经常是上车机会。</strong>如果 MA10 都撑不住，短期就要小心了。</td>
        </tr>
        <tr>
          <td><strong>MA20</strong></td>
          <td>月线</td>
          <td>短线波段客（一个月交易者）</td>
          <td>布林带的中轨用的就是 MA20。<strong>股价站上 MA20 = 短期转多</strong>，跌破 = 短期转空。很多量化策略把 MA20 当作"多空分界"。</td>
        </tr>
        <tr>
          <td><strong>MA60</strong></td>
          <td>季线</td>
          <td>机构、波段交易者</td>
          <td><strong style="color: var(--vp-c-brand-1);">实战中最重要的一条均线。</strong>代表一个季度的平均成本，是大资金进出的"痕迹"。股价站上 MA60 且 MA60 向上，中期趋势看多；反之看空。</td>
        </tr>
        <tr>
          <td><strong>MA120</strong></td>
          <td>半年线</td>
          <td>大机构、长线资金</td>
          <td>半年来的平均成本。在牛市中，MA120 是强支撑——跌到这里，大资金通常会出手；在熊市中，MA120 是强压力——反弹到这里，被套的人会蜂拥卖出。</td>
        </tr>
        <tr>
          <td><strong>MA250</strong></td>
          <td>年线 / 牛熊线</td>
          <td>所有人（市场整体）</td>
          <td><strong>全市场公认的牛熊分界线。</strong>股价在年线上方 = 牛市格局；在年线下方 = 熊市格局。一旦年线被有效突破（放量站稳），往往意味着大行情来了。</td>
        </tr>
      </tbody>
    </table>

    <!-- 实际场景 -->
    <h2 id="real-world">三、不同场景应该看哪条线？</h2>

    <p>很多人一打开软件把所有均线都调出来，屏幕上密密麻麻——这反而看不出什么了。不同场景，选不同的线：</p>

    <div class="scene-list">
      <div class="scene-item">
        <span class="scene-emoji">🔍</span>
        <div>
          <strong>做短线（几天到一周）</strong>
          <p>重点看 MA5 和 MA10。MA5 向上、股价在 MA5 上方，短期就没什么好怕的。MA5 走平或拐头向下，果断减仓。</p>
        </div>
      </div>
      <div class="scene-item">
        <span class="scene-emoji">📈</span>
        <div>
          <strong>做波段（几周到几个月）</strong>
          <p>重点看 MA20 和 MA60。MA20 定"能不能做"，MA60 定"往哪做"。两者都向上，安心持股；有一个不行了，心中要有数。</p>
        </div>
      </div>
      <div class="scene-item">
        <span class="scene-emoji">🏔️</span>
        <div>
          <strong>做长线（半年以上）</strong>
          <p>重点看 MA120 和 MA250。长线不需要天天盯，只需关注这两条线的方向和股价的相对位置。只要股价在 MA250 上方且 MA250 向上，大方向就没问题。</p>
        </div>
      </div>
      <div class="scene-item">
        <span class="scene-emoji">📋</span>
        <div>
          <strong>日常复盘（所有周期都看）</strong>
          <p>每条线看一遍：短期均线看热度、中期均线看趋势、长期均线看格局。<strong>短线、中线、长线三条线的方向一致时，是最舒服的行情。</strong></p>
        </div>
      </div>
    </div>

    <!-- 多周期共振 -->
    <h2 id="resonance">四、多周期共振——最值得等的信号</h2>

    <p>最有价值的均线信号叫<strong>多周期共振</strong>——短期、中期、长期均线<strong>方向一致往上</strong>，而且股价在所有均线之上。这意味着：</p>

    <div class="resonance-box">
      <ul>
        <li>短线客在赚钱（股价在 MA5/MA10 上方）</li>
        <li>波段客在赚钱（股价在 MA20/MA60 上方）</li>
        <li>长线投资者也在赚钱（股价在 MA120/MA250 上方）</li>
        <li><strong>所有资金群体达成共识——往上涨</strong></li>
      </ul>
    </div>

    <p>这种"大家都赚钱"的状态下，抛压最小，趋势最稳。反过来，如果各周期均线方向紊乱——短期向上、中期横着、长期向下——说明市场没有共识，这种行情做起来很累，效果还不好。</p>

    <div class="callout-tip">
      <strong>给小白的一句话</strong>
      <p>别追求把所有均线都看清楚。刚开始，<strong>只留三条就够了：MA5 看短线、MA20 看波段、MA60 看趋势。</strong>等这三条线看熟了，再逐渐加其他的。</p>
    </div>

    <div class="summary-box">
      <p>每条均线代表一群不同的交易者，它们的方向和排列关系，就是所有市场参与者的"集体投票结果"。均线不是数学公式，<strong>均线是人心</strong>。</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDark } from '@vueuse/core'
import { calcMA } from '~/utils/chartData'

type OhlcPoint = [number, number, number, number]

const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: 'light',
})

const outlineData = [
  { id: 'title', title: '各周期含义', level: 1 },
  { id: 'three-families', title: '三条均线三个家族', level: 2 },
  { id: 'period-detail', title: '每条均线的实战含义', level: 2 },
  { id: 'real-world', title: '不同场景看哪条线', level: 2 },
  { id: 'resonance', title: '多周期共振', level: 2 },
]

// ---- K线 + 多周期均线 综合图表 ----
const periodsDates = (() => {
  const now = new Date()
  const arr: string[] = []
  for (let i = 149; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    arr.push(`${d.getMonth() + 1}-${String(d.getDate()).padStart(2, '0')}`)
  }
  return arr
})()

// 构造一个完整的"上涨→震荡→下跌→筑底反弹"周期，让不同周期均线的反应速度差异充分展现
const periodsData = (() => {
  const ohlc: OhlcPoint[] = []
  let price = 30

  // 阶段1（0-39）：稳步上涨，30 → 50
  for (let i = 0; i < 40; i++) {
    const trend = 0.42 + Math.random() * 0.55
    const open = price
    const close = +(open + trend + (Math.random() - 0.4) * 1).toFixed(2)
    const high = +(Math.max(open, close) + Math.random() * 0.9).toFixed(2)
    const low = +(Math.min(open, close) - Math.random() * 0.6).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  // 阶段2（40-69）：高位震荡筑顶，48-54 之间
  for (let i = 0; i < 30; i++) {
    const change = (Math.random() - 0.45) * 2.8
    const open = price
    const close = +(open + change).toFixed(2)
    const clamped = Math.max(46, Math.min(55, close))
    const high = +(Math.max(open, clamped) + Math.random() * 1).toFixed(2)
    const low = +(Math.min(open, clamped) - Math.random() * 1).toFixed(2)
    ohlc.push([open, clamped, high, low])
    price = clamped
  }

  // 阶段3（70-109）：持续下跌，50 → 25
  for (let i = 0; i < 40; i++) {
    const trend = -0.55 - Math.random() * 0.65
    const open = price
    const close = +(open + trend + (Math.random() - 0.4) * 1.2).toFixed(2)
    const high = +(Math.max(open, close) + Math.random() * 0.7).toFixed(2)
    const low = +(Math.min(open, close) - Math.random() * 0.9).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  // 阶段4（110-149）：底部震荡后反弹，25 → 32
  for (let i = 0; i < 40; i++) {
    const phase = i < 20 ? 0.05 : 0.35
    const open = price
    const close = +(open + phase + (Math.random() - 0.45) * 1.5).toFixed(2)
    const high = +(Math.max(open, close) + Math.random() * 0.8).toFixed(2)
    const low = +(Math.min(open, close) - Math.random() * 0.8).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  return ohlc
})()

const periodsChartOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const gridColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'

  const closes = periodsData.map(d => d[1])

  const maLines = [
    { name: 'MA5', period: 5, color: '#f5b82e', width: 1 },
    { name: 'MA10', period: 10, color: '#3b82f6', width: 1 },
    { name: 'MA20', period: 20, color: '#a855f7', width: 1.2 },
    { name: 'MA60', period: 60, color: '#ef4444', width: 1.5 },
    { name: 'MA120', period: 120, color: '#f97316', width: 1.5 },
    { name: 'MA250', period: 250, color: '#06b6d4', width: 1.8 },
  ]

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    legend: {
      data: ['K线', ...maLines.map(m => m.name)],
      top: 4,
      textStyle: { color: axisLabelColor, fontSize: 10 },
      itemWidth: 14,
      itemHeight: 2,
      type: 'scroll',
    },
    grid: { left: '8%', right: '3%', top: '8%', bottom: '16%' },
    xAxis: {
      type: 'category',
      data: periodsDates,
      axisLine: { lineStyle: { color: '#334155' } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 10, interval: 19 },
      splitLine: { show: false },
    },
    yAxis: {
      scale: true,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: gridColor } },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    series: [
      {
        name: 'K线',
        type: 'candlestick',
        data: periodsData,
        itemStyle: {
          color: '#ef4444',
          color0: '#22c55e',
          borderColor: '#ef4444',
          borderColor0: '#22c55e',
        },
        z: 5,
      },
      ...maLines.map(m => ({
        name: m.name,
        type: 'line',
        data: calcMA(closes, m.period),
        smooth: true,
        symbol: 'none',
        lineStyle: { color: m.color, width: m.width },
        z: 10,
      })),
    ],
  }
})
</script>

<style scoped>
.page-intro {
  font-size: 1.05rem;
  line-height: 1.9;
  color: var(--vp-c-text-2);
  margin-bottom: 2rem;
}

h2 {
  font-size: 1.5rem;
  font-weight: 700;
  margin-top: 2.5rem;
  margin-bottom: 0.75rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--vp-c-border);
}

h3 {
  font-size: 1.15rem;
  font-weight: 600;
  margin-top: 1.75rem;
  margin-bottom: 0.5rem;
}

p {
  line-height: 1.85;
  color: var(--vp-c-text-2);
  margin-bottom: 1rem;
}

ul, ol { padding-left: 1.2rem; line-height: 1.8; color: var(--vp-c-text-2); }
li { margin-bottom: 0.3rem; }

.family-cards {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1.25rem;
  margin: 1.25rem 0;
}
@media (max-width: 900px) { .family-cards { grid-template-columns: 1fr; } }

.family-card {
  border-radius: 12px;
  padding: 1.5rem;
  border: 1px solid var(--vp-c-border);
}
.family-card.short { background: rgba(239, 68, 68, 0.04); }
.family-card.mid { background: rgba(245, 184, 46, 0.04); }
.family-card.long { background: rgba(59, 130, 246, 0.04); }

.family-header { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; }
.family-header h3 { margin: 0; font-size: 1rem; }
.family-icon { font-size: 1.3rem; }

.family-tagline { font-size: 0.85rem; color: var(--vp-c-text-3); margin-bottom: 0.75rem; font-style: italic; }
.family-card > p { font-size: 0.88rem; margin-bottom: 0; }

.scene-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 1.25rem 0;
}
.scene-item {
  display: flex;
  gap: 1rem;
  padding: 1.15rem 1.5rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
}
.scene-emoji { flex-shrink: 0; font-size: 1.3rem; }
.scene-item strong { display: block; margin-bottom: 0.25rem; }
.scene-item p { margin: 0 !important; font-size: 0.88rem; }

.resonance-box {
  background: var(--vp-c-bg-soft);
  border: 2px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.25rem 1.5rem;
  margin: 1rem 0;
}
.resonance-box ul { margin: 0; }
.resonance-box li { font-size: 0.95rem; }

.summary-box {
  background: var(--vp-c-bg-soft);
  border: 2px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.5rem 2rem;
  margin: 1.25rem 0;
}
.summary-box p { margin: 0; font-size: 1.05rem; font-weight: 600; }
</style>
