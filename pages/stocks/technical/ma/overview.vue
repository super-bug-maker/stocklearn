<template>
  <div class="ma-overview-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">均线 —— 最简单、最稳定的趋势工具</h1>
    <p class="page-intro">
      如果你只能学一个技术指标，那就学<strong>均线</strong>。它不花哨，不复杂，但它是所有技术分析工具里<strong>最经得起时间考验</strong>的那一个。掌握了均线，你就等于拥有了一张看懂趋势的"地图"。
    </p>

    <!-- K线 + 均线 组合图 -->
    <ECharts :option="overviewChartOption" :height="420" :min-height="380" zoom />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>上图是 <strong>K 线 + 三条均线（MA5 / MA10 / MA20）</strong> 的组合图。你能直观地看到：当均线向上发散、K线在均线上方时，趋势健康向上；当均线走平粘合、K线反复穿越均线时，市场进入震荡；当均线向下发散、K线在均线下方时，趋势转弱。试着把注意力从单根 K 线的涨跌，转移到均线勾勒出的"大方向"上。</p>
    </div>

    <!-- 什么是均线 -->
    <h2 id="what-is-ma">一、什么是均线？一句话就能懂</h2>

    <p>均线，全称<strong>移动平均线（Moving Average，简称 MA）</strong>。简单到一句话就能讲清楚：</p>

    <div class="highlight-box">
      <p class="highlight-text">把最近 N 天的收盘价加起来，除以 N，就是均线。</p>
    </div>

    <p>比如 <strong>5 日均线（MA5）</strong>，就是把最近 5 个交易日的收盘价取个平均数。今天过了，就把最前面那天的价格去掉，加上今天的价格，再算一个新的平均值。所以它叫"移动"平均线——随着时间推移，它一直在"移动"。</p>

    <p>一条线往图上一放，股价今天是在线上面还是线下面，一眼就看出来了。线往上还是往下，趋势的方向也一目了然。</p>

    <div class="callout-tip">
      <strong>小白理解</strong>
      <p>把均线想象成一条"平均成本线"。如果股价在 MA5 上方，说明最近 5 天买进的人大多数都赚钱了，心情好，更愿意继续持有；如果在下方，说明大部分人被套了，稍微反弹就有人想跑。</p>
    </div>

    <!-- 均线为什么有效 -->
    <h2 id="why-works">二、均线为什么管用？</h2>

    <p>均线背后其实没有高深的数学，它之所以有效，是因为它反映了一个非常朴素的市场心理：</p>

    <div class="reason-cards">
      <div class="reason-card">
        <span class="reason-num">01</span>
        <div>
          <strong>平滑噪音，露出趋势</strong>
          <p>每天的价格波动充满了"噪音"——一个消息、一笔大单都可能让价格跳一下。均线把几天的价格揉在一起，把这些噪音<strong>熨平</strong>了。趋势的真正方向就露出来了。</p>
        </div>
      </div>
      <div class="reason-card">
        <span class="reason-num">02</span>
        <div>
          <strong>代表了市场平均成本</strong>
          <p>均线本质上是"N 天内所有人的平均买入价"。这个价格天然就是一个心理关口——赚了钱的人想守住利润，亏了钱的人想回本。所以价格每次靠近均线，都会有大量买卖决策发生。</p>
        </div>
      </div>
      <div class="reason-card">
        <span class="reason-num">03</span>
        <div>
          <strong>简单，所以被广泛使用</strong>
          <p>正因为简单，全球的交易者、机构、量化基金都在用均线。当<strong>足够多的人</strong>认为某条均线很重要时，它就真的变得重要了——这是一种"自我实现的预言"。</p>
        </div>
      </div>
    </div>

    <!-- 看均线 -->
    <h2 id="how-to-read">三、看均线就看三件事</h2>

    <p>均线的用法很多，但核心就这三个维度，把这三件事看懂了，也就掌握了均线的精髓：</p>

    <table>
      <thead>
        <tr><th>看什么</th><th>怎么判断</th><th>意义</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>方向</strong></td>
          <td>均线向上 = 上升趋势<br/>均线向下 = 下降趋势<br/>均线走平 = 震荡无趋势</td>
          <td>判断<strong>能不能做</strong>——上升趋势做多，下降趋势别乱抄底</td>
        </tr>
        <tr>
          <td><strong>角度</strong></td>
          <td>角度越陡 = 趋势越强<br/>角度放缓 = 趋势减弱</td>
          <td>判断<strong>趋势的健康程度</strong>——角度由陡变平缓，说明趋势可能快到头了</td>
        </tr>
        <tr>
          <td><strong>位置</strong></td>
          <td>股价在均线上方 = 多头占优<br/>股价在均线下方 = 空头占优</td>
          <td>判断<strong>当前谁在主导</strong>——站上均线是好事，跌破均线要警惕</td>
        </tr>
      </tbody>
    </table>

    <!-- 均线 vs K线 -->
    <h2 id="ma-vs-kline">四、K线和均线，它俩什么关系？</h2>

    <p>如果 K 线是你看到的"每一帧画面"，那均线就是把这些画面连起来的"剧情线"。上方组合图中的每根 K 线都在讲当天的故事，而三条均线把这些故事串成了一条清晰的脉络。</p>

    <div class="compare-grid">
      <div class="compare-card">
        <h4>K 线</h4>
        <ul>
          <li>告诉你今天发生了什么</li>
          <li>反映短期的情绪和博弈</li>
          <li>容易受到随机波动的干扰</li>
          <li>容易"骗线"——单根 K 线可能误导你</li>
        </ul>
      </div>
      <div class="compare-card">
        <h4>均线</h4>
        <ul>
          <li>告诉你一段时间内的大方向</li>
          <li>反映中长期的趋势和共识</li>
          <li>过滤掉短期的噪音和杂波</li>
          <li>比 K 线更"诚实"——趋势很难伪装</li>
        </ul>
      </div>
    </div>

    <p>一句话总结：<strong>K 线看博弈，均线看趋势。</strong>K 线告诉你多空今天谁打赢了，均线告诉你这场战争往哪个方向推进。</p>

    <!-- 均线缺点 -->
    <h2 id="limits">五、均线不是什么万能药</h2>

    <p>虽然均线很好用，但必须知道它的短板，否则会用出问题：</p>

    <div class="callout-warning">
      <strong>均线的三大缺点</strong>
      <ul>
        <li><strong>滞后性：</strong>均线是基于"过去"的数据算出来的，价格已经涨了一段了，均线才刚开始拐头。它不会预测，只会确认。</li>
        <li><strong>震荡市表现差：</strong>在横盘震荡行情中，均线反复交叉，会发出很多假信号。</li>
        <li><strong>单均线信息有限：</strong>一条均线只能告诉你一个周期的情况，需要多周期配合使用。</li>
      </ul>
    </div>

    <p>但话说回来，<strong>滞后不是均线的毛病，是它的定位。</strong>均线本来就不是用来"抄底逃顶"的——它是用来"确认趋势、跟随趋势"的。你要是在震荡市里用它，那就像拿鱼竿打猎，不是工具的错。</p>

    <div class="summary-box">
      <p>均线是技术分析里面<strong>最不性感、但最实用</strong>的工具。它不会让你一天抓三个涨停，但它能让你<strong>不被一根大阴线吓得割肉、不被一次假突破骗进去追高</strong>。</p>
      <p class="last-word">学均线，学的不是预测，是<strong>纪律</strong>。</p>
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
  { id: 'title', title: '均线概览', level: 1 },
  { id: 'what-is-ma', title: '什么是均线', level: 2 },
  { id: 'why-works', title: '均线为什么管用', level: 2 },
  { id: 'how-to-read', title: '看均线就看三件事', level: 2 },
  { id: 'ma-vs-kline', title: 'K线和均线的关系', level: 2 },
  { id: 'limits', title: '均线的短板', level: 2 },
]

// ---- K线 + 均线 综合图表 ----
const overviewDates = (() => {
  const now = new Date()
  const arr: string[] = []
  for (let i = 79; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    arr.push(`${d.getMonth() + 1}-${String(d.getDate()).padStart(2, '0')}`)
  }
  return arr
})()

// 构造数据：前30天上行趋势 → 中间25天震荡 → 后25天先回调再反弹
const overviewData = (() => {
  const ohlc: OhlcPoint[] = []
  let price = 28

  // 阶段1（0-29）：上升趋势，价格从28涨到42
  for (let i = 0; i < 30; i++) {
    const trend = 0.35 + Math.random() * 0.5
    const open = price
    const close = +(open + trend + (Math.random() - 0.35) * 1.2).toFixed(2)
    const high = +(Math.max(open, close) + Math.random() * 0.8).toFixed(2)
    const low = +(Math.min(open, close) - Math.random() * 0.6).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  // 阶段2（30-54）：高位震荡，价格在38-44之间波动
  for (let i = 0; i < 25; i++) {
    const change = (Math.random() - 0.48) * 2.5
    const open = price
    const close = +(open + change).toFixed(2)
    const clampedClose = Math.max(38, Math.min(44, close))
    const high = +(Math.max(open, clampedClose) + Math.random() * 0.8).toFixed(2)
    const low = +(Math.min(open, clampedClose) - Math.random() * 0.8).toFixed(2)
    ohlc.push([open, clampedClose, high, low])
    price = clampedClose
  }

  // 阶段3（55-79）：先回调后企稳反弹，价格从42跌到35再反弹到38
  for (let i = 0; i < 25; i++) {
    const phase = i < 14 ? -0.5 : 0.3
    const open = price
    const close = +(open + phase + (Math.random() - 0.45) * 1.5).toFixed(2)
    const high = +(Math.max(open, close) + Math.random() * 0.7).toFixed(2)
    const low = +(Math.min(open, close) - Math.random() * 0.7).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  return ohlc
})()

const overviewChartOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const gridColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'

  const closes = overviewData.map(d => d[1])
  const ma5 = calcMA(closes, 5)
  const ma10 = calcMA(closes, 10)
  const ma20 = calcMA(closes, 20)

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    legend: {
      data: ['K线', 'MA5', 'MA10', 'MA20'],
      top: 4,
      textStyle: { color: axisLabelColor, fontSize: 11 },
      itemWidth: 18,
      itemHeight: 2,
    },
    grid: { left: '8%', right: '3%', top: '8%', bottom: '16%' },
    xAxis: {
      type: 'category',
      data: overviewDates,
      axisLine: { lineStyle: { color: '#334155' } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 10, interval: 9 },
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
        data: overviewData,
        itemStyle: {
          color: '#ef4444',
          color0: '#22c55e',
          borderColor: '#ef4444',
          borderColor0: '#22c55e',
        },
      },
      {
        name: 'MA5',
        type: 'line',
        data: ma5,
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#f5b82e', width: 1.2 },
      },
      {
        name: 'MA10',
        type: 'line',
        data: ma10,
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#3b82f6', width: 1.2 },
      },
      {
        name: 'MA20',
        type: 'line',
        data: ma20,
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#a855f7', width: 1.5 },
      },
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

.highlight-box {
  background: var(--vp-c-bg-soft);
  border: 2px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.5rem 2rem;
  margin: 1.5rem 0;
  text-align: center;
}
.highlight-text {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin: 0 !important;
}

.reason-cards {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1.25rem 0;
}
.reason-card {
  display: flex;
  gap: 1rem;
  padding: 1.15rem 1.5rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
}
.reason-num {
  flex-shrink: 0;
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--vp-c-brand-1);
  opacity: 0.5;
}
.reason-card strong {
  display: block;
  margin-bottom: 0.25rem;
  font-size: 1.02rem;
}
.reason-card p { margin: 0 !important; font-size: 0.88rem; }

.compare-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin: 1.25rem 0;
}
.compare-card {
  padding: 1.25rem 1.5rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
}
.compare-card h4 { margin: 0 0 0.75rem; font-size: 1.05rem; }
.compare-card ul { font-size: 0.88rem; }

.summary-box {
  background: var(--vp-c-bg-soft);
  border: 2px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.5rem 2rem;
  margin: 1.25rem 0;
}
.summary-box p { margin: 0 0 0.75rem; }
.summary-box .last-word {
  font-size: 1.1rem;
  color: var(--vp-c-brand-1);
  margin-top: 1rem;
  font-weight: 700;
}

@media (max-width: 640px) {
  .compare-grid { grid-template-columns: 1fr; }
}
</style>
