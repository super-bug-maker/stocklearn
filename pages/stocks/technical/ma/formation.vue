<template>
  <div class="ma-formation-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">均线形态实战 —— 多头排列、空头排列、均线拐头</h1>
    <p class="page-intro">
      学会了看单条均线只是第一步，多条均线组合在一起形成的"形态"，才是均线分析的真正杀招。这就好比单看一个人走路看不出什么，但一群人走成一列——你一眼就能看出他们往哪个方向。
    </p>

    <!-- 多头排列 -->
    <h2 id="bull-alignment">一、多头排列 —— 最舒服的持股状态</h2>

    <h3>什么是多头排列？</h3>
    <p><strong>短期均线在最上面，中期均线在中间，长期均线在最下面，而且全部向上发散。</strong>就像一把打开的扇子，越往上越短，越往下越长。</p>

    <div class="alignment-diagram bull">
      <div class="align-lines">
        <span class="align-line short">MA5 ↑</span>
        <span class="align-line short2">MA10 ↑</span>
        <span class="align-line mid">MA20 ↑</span>
        <span class="align-line mid2">MA60 ↑</span>
        <span class="align-line long">MA120/MA250 ↑</span>
      </div>
      <div class="align-note">短期在上 → 长期在下 → 全部向上 → 多头排列</div>
    </div>

    <!-- K线 + 均线 多头排列图 -->
    <ECharts :option="bullAlignChartOption" :height="380" :min-height="340" zoom />

    <div class="callout-tip">
      <strong>图表解读</strong>
      <p>这是最典型的多头排列走势。注意三条均线的排列顺序：<span style="color:#f5b82e;font-weight:bold">MA5（金）</span>在最上面 → <span style="color:#3b82f6;font-weight:bold">MA10（蓝）</span>居次 → <span style="color:#a855f7;font-weight:bold">MA20（紫）</span>在最下面，全部向上发散，像一把展开的扇子。K 线始终在 MA5 附近运行，每次回调到 MA10 或 MA20 就被买盘托起——这就是典型的多头行情，<strong>持股不动就是最好的策略</strong>。</p>
    </div>

    <h3>多头排列的实战意义</h3>
    <p>多头排列意味着<strong>所有时间周期的买入者都在赚钱</strong>——短线客赚、波段客赚、长线客也赚。这种情况下，抛压最小、持股体验最好、趋势延续的概率最大。</p>

    <div class="usage-box">
      <div class="usage-item good">
        <strong>✅ 应该做什么</strong>
        <ul>
          <li>坚定持股，不要被小回调吓跑</li>
          <li>每一次回调到短期均线（MA5/MA10）附近，都是加仓机会</li>
          <li>不破 MA20 不用紧张，不破 MA60 不用恐慌</li>
          <li>把止损设在 MA60 下方——破了才算趋势可能变了</li>
        </ul>
      </div>
      <div class="usage-item bad">
        <strong>❌ 不要做什么</strong>
        <ul>
          <li>不要在多头排列的时候猜顶做空</li>
          <li>不要因为"涨太多了"就主动止盈下车</li>
          <li>不要被一两根阴线吓到——趋势不会一天就变</li>
          <li>最蠢的事：多头排列里不断高抛低吸，结果踏空了</li>
        </ul>
      </div>
    </div>

    <div class="emotion-text">
      <p>多头排列就像坐上一辆正在加速的高铁——你不需要知道司机怎么开的，你只需要知道这辆车正在往前开，而且一时半会儿停不下来。你唯一要做的，就是<strong>别在中间自己跳下去</strong>。</p>
    </div>

    <!-- 空头排列 -->
    <h2 id="bear-alignment">二、空头排列 —— 管住手就是赢</h2>

    <h3>什么是空头排列？</h3>
    <p><strong>和多头排列正好反过来：长期均线在最上面，短期均线在最下面，全部均线向下发散。</strong>像一个倒扣的扇子，越往下越短。</p>

    <div class="alignment-diagram bear">
      <div class="align-lines">
        <span class="align-line long">MA120/MA250 ↓</span>
        <span class="align-line mid2">MA60 ↓</span>
        <span class="align-line mid">MA20 ↓</span>
        <span class="align-line short2">MA10 ↓</span>
        <span class="align-line short">MA5 ↓</span>
      </div>
      <div class="align-note">长期在上 → 短期在下 → 全部向下 → 空头排列</div>
    </div>

    <!-- K线 + 均线 空头排列图 -->
    <ECharts :option="bearAlignChartOption" :height="380" :min-height="340" zoom />

    <div class="callout-warning">
      <strong>图表解读</strong>
      <p>典型的空头排列走势。均线排列顺序完全颠倒：<span style="color:#a855f7;font-weight:bold">MA20（紫）</span>在最上面压制 → <span style="color:#3b82f6;font-weight:bold">MA10（蓝）</span>居中 → <span style="color:#f5b82e;font-weight:bold">MA5（金）</span>在最下面，全部向下发散。K 线每次反弹碰到均线就被压回来——<strong>每一条均线都是一层天花板</strong>。在均线没有扭转之前，每一次反弹都是离场的机会。</p>
    </div>

    <h3>空头排列的实战意义</h3>
    <p>空头排列意味着<strong>所有时间周期的买入者都在亏钱</strong>——每一条均线都是反弹的"天花板"。每次反弹到某条均线附近，都会有被套的人急切地卖出解套，形成层层压力。</p>

    <div class="usage-box">
      <div class="usage-item good">
        <strong>✅ 应该做什么</strong>
        <ul>
          <li>空仓观望是最好的策略</li>
          <li>耐心等，等到空头排列结束再考虑进场</li>
          <li>如果实在手痒，轻仓做反弹，到了均线压制位置就跑</li>
        </ul>
      </div>
      <div class="usage-item bad">
        <strong>❌ 不要做什么</strong>
        <ul>
          <li>不要抄底——你以为抄的是底，下面还有地下室</li>
          <li>不要在空头排列中重仓死扛</li>
          <li>不要被一两天的大阳线骗进去——趋势逆转需要时间</li>
          <li>不要在反弹到均线时追高——那个位置的卖压最大</li>
        </ul>
      </div>
    </div>

    <div class="callout-warning">
      <strong>空头排列下的反弹就像溺水的人挣扎着浮出水面</strong>
      <p>看起来好像有希望了，但重力（趋势）会把它再次拉下去。在均线没有扭转之前，每一次反弹都是离场的机会，不是入场的机会。</p>
    </div>

    <!-- 均线拐头 -->
    <h2 id="ma-turn">三、均线拐头 —— 趋势正在"翻脸"的信号</h2>

    <p>均线方向变化不是一瞬间完成的，它有一个过程：上升 → 走平 → 下降（或反过来）。这个"拐头"的过程，就是趋势转换的关键窗口。</p>

    <!-- K线 + 均线 拐头图 -->
    <ECharts :option="turnChartOption" :height="380" :min-height="340" zoom />

    <div class="callout-tip">
      <strong>图表解读</strong>
      <p>这张图展示了均线拐头的完整过程：前期 K 线和均线一路上涨（<span style="color:#ef4444;font-weight:bold">MA60 红色</span>向上），到高位后 K 线开始走弱、反复震荡，MA20 率先走平并向下弯头（紫线在图中部开始掉头），随后 MA60 也从上升变为走平（红线的斜率越来越平）。注意看 K 线在这期间的配合——先是高位出现长阴线，随后反弹无力、K 线被均线压制。拐头不是一瞬间，而是一个<strong>斜率从陡到平再到反向</strong>的过程。</p>
    </div>

    <h3>三种拐头形态</h3>

    <div class="turn-cards">
      <div class="turn-card bull-turn">
        <h4>🐂 向上拐头 —— 空转多的信号</h4>
        <p>均线从向下 → 走平 → 向上翘头。特别是<strong>MA60 的向上拐头</strong>，往往是中期行情启动的标志。因为 MA60 够重，它拐头说明不是一两天的反弹，而是方向真的变了。</p>
        <p class="turn-tip">实战：看到 MA60 走平开始翘头，且股价站在 MA60 上方，就可以开始建仓。这是右侧交易者最喜欢的信号。</p>
      </div>
      <div class="turn-card bear-turn">
        <h4>🐻 向下拐头 —— 多转空的信号</h4>
        <p>均线从向上 → 走平 → 向下弯头。均线的角度由陡变平缓就是预警，一旦开始向下弯，说明前面涨的势头已经耗尽了。<strong>MA20 向下拐头</strong>短线就要减仓，<strong>MA60 向下拐头</strong>中线必须重视。</p>
        <p class="turn-tip">实战：高位看到 MA20 走平并开始下弯，先减一半仓位。不要等 MA60 拐头，MA60 拐头的时候股价已经跌了很多了。</p>
      </div>
      <div class="turn-card flat">
        <h4>📏 走平粘合 —— 暴风雨前的宁静</h4>
        <p>多条均线走平并且纠缠在一起，像一团乱麻。这说明市场没有方向，多空双方暂时平衡。但这种状态不会持续太久——<strong>均线粘合到极致就会发散，发散的方向就是下一波趋势的方向。</strong></p>
        <p class="turn-tip">实战：均线粘合时不要轻易进场，等它发散——放量突破粘合区向上，跟进做多；放量跌破粘合区向下，清仓观望。</p>
      </div>
    </div>

    <div class="summary-box">
      <p><strong>均线形态的心法：</strong>多头排列安心持股，空头排列管住双手，均线拐头注意变盘，粘合发散是行情的起点。<br/>把这四句话刻在脑子里，均线的实战功力就上了一个台阶。</p>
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
  { id: 'title', title: '均线形态实战', level: 1 },
  { id: 'bull-alignment', title: '多头排列', level: 2 },
  { id: 'bear-alignment', title: '空头排列', level: 2 },
  { id: 'ma-turn', title: '均线拐头', level: 2 },
]

// ---- 通用工厂 ----
function makeChartOption(dates: string[], ohlc: OhlcPoint[], maPeriods: number[], maColors: string[], maWidths: number[], legendData: string[]) {
  return computed(() => {
    const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
    const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
    const gridColor = isDark.value ? '#1e293b' : '#e2e8f0'
    const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'

    const closes = ohlc.map(d => d[1])

    const maSeries = maPeriods.map((p, i) => ({
      name: `MA${p}`,
      type: 'line' as const,
      data: calcMA(closes, p),
      smooth: true,
      symbol: 'none',
      lineStyle: { color: maColors[i], width: maWidths[i] },
      z: 10,
    }))

    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross' },
        backgroundColor: bg,
        borderColor: isDark.value ? '#334155' : '#e2e8f0',
        textStyle: { color: textColor, fontSize: 12 },
      },
      legend: {
        data: legendData,
        top: 4,
        textStyle: { color: axisLabelColor, fontSize: 10 },
        itemWidth: 16,
        itemHeight: 2,
      },
      grid: { left: '8%', right: '3%', top: '8%', bottom: '16%' },
      xAxis: {
        type: 'category',
        data: dates,
        axisLine: { lineStyle: { color: '#334155' } },
        axisTick: { show: false },
        axisLabel: { color: axisLabelColor, fontSize: 10, interval: Math.floor(dates.length / 10) || 1 },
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
          data: ohlc,
          itemStyle: {
            color: '#ef4444',
            color0: '#22c55e',
            borderColor: '#ef4444',
            borderColor0: '#22c55e',
          },
          z: 5,
        },
        ...maSeries,
      ],
    }
  })
}

// ---- 多头排列数据：60天持续上涨，均线从粘合到发散 ----
const bullDates = Array.from({ length: 55 }, (_, i) => {
  const d = new Date()
  d.setDate(d.getDate() - (54 - i))
  return `${d.getMonth() + 1}-${String(d.getDate()).padStart(2, '0')}`
})

const bullData = (() => {
  const ohlc: OhlcPoint[] = []
  let price = 25
  for (let i = 0; i < 55; i++) {
    const trend = 0.3 + (i / 55) * 0.6
    const open = price
    const close = +(open + trend + (Math.random() - 0.38) * 1).toFixed(2)
    const high = +(Math.max(open, close) + Math.random() * 0.7).toFixed(2)
    const low = +(Math.min(open, close) - Math.random() * 0.5).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }
  return ohlc
})()

const bullAlignChartOption = makeChartOption(bullDates, bullData, [5, 10, 20], ['#f5b82e', '#3b82f6', '#a855f7'], [1.2, 1.2, 1.6], ['K线', 'MA5', 'MA10', 'MA20'])

// ---- 空头排列数据：60天持续下跌，均线从粘合到下压发散 ----
const bearDates = Array.from({ length: 55 }, (_, i) => {
  const d = new Date()
  d.setDate(d.getDate() - (54 - i))
  return `${d.getMonth() + 1}-${String(d.getDate()).padStart(2, '0')}`
})

const bearData = (() => {
  const ohlc: OhlcPoint[] = []
  let price = 42
  for (let i = 0; i < 55; i++) {
    const trend = -0.28 - (i / 55) * 0.55
    const open = price
    const close = +(open + trend + (Math.random() - 0.42) * 1).toFixed(2)
    const high = +(Math.max(open, close) + Math.random() * 0.6).toFixed(2)
    const low = +(Math.min(open, close) - Math.random() * 0.7).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }
  return ohlc
})()

const bearAlignChartOption = makeChartOption(bearDates, bearData, [5, 10, 20], ['#f5b82e', '#3b82f6', '#a855f7'], [1.2, 1.2, 1.6], ['K线', 'MA5', 'MA10', 'MA20'])

// ---- 均线拐头数据：上涨 → 筑顶 → 拐头下跌 ----
const turnDates = Array.from({ length: 70 }, (_, i) => {
  const d = new Date()
  d.setDate(d.getDate() - (69 - i))
  return `${d.getMonth() + 1}-${String(d.getDate()).padStart(2, '0')}`
})

const turnData = (() => {
  const ohlc: OhlcPoint[] = []
  let price = 30

  // 阶段1（0-29）：上涨
  for (let i = 0; i < 30; i++) {
    const trend = 0.5 + Math.random() * 0.5
    const open = price
    const close = +(open + trend + (Math.random() - 0.4) * 0.8).toFixed(2)
    const high = +(Math.max(open, close) + Math.random() * 0.8).toFixed(2)
    const low = +(Math.min(open, close) - Math.random() * 0.6).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  // 阶段2（30-49）：筑顶震荡，均线走平
  for (let i = 0; i < 20; i++) {
    const change = (Math.random() - 0.5) * 2.5
    const open = price
    const close = +(open + change).toFixed(2)
    const clamped = Math.max(44, Math.min(51, close))
    const high = +(Math.max(open, clamped) + Math.random() * 1).toFixed(2)
    const low = +(Math.min(open, clamped) - Math.random() * 1).toFixed(2)
    ohlc.push([open, clamped, high, low])
    price = clamped
  }

  // 阶段3（50-69）：下跌，均线向下拐头
  for (let i = 0; i < 20; i++) {
    const trend = -0.6 - Math.random() * 0.6
    const open = price
    const close = +(open + trend + (Math.random() - 0.4) * 1).toFixed(2)
    const high = +(Math.max(open, close) + Math.random() * 0.7).toFixed(2)
    const low = +(Math.min(open, close) - Math.random() * 0.9).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  return ohlc
})()

const turnChartOption = makeChartOption(turnDates, turnData, [20, 60], ['#a855f7', '#ef4444'], [1.5, 2], ['K线', 'MA20', 'MA60'])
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

.alignment-diagram {
  border-radius: 12px;
  padding: 1.5rem;
  margin: 1.25rem 0;
  border: 1px solid var(--vp-c-border);
}
.alignment-diagram.bull {
  background: rgba(239, 68, 68, 0.04);
}
.alignment-diagram.bear {
  background: rgba(34, 197, 94, 0.04);
}
.align-lines {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 1rem;
}
.align-line {
  display: block;
  padding: 0.4rem 1rem;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.9rem;
  text-align: center;
}
.align-line.short { background: rgba(239, 68, 68, 0.15); width: 40%; }
.align-line.short2 { background: rgba(239, 68, 68, 0.12); width: 50%; }
.align-line.mid { background: rgba(245, 184, 46, 0.1); width: 60%; }
.align-line.mid2 { background: rgba(245, 184, 46, 0.08); width: 75%; }
.align-line.long { background: rgba(59, 130, 246, 0.08); width: 90%; }

.bear .align-line.short { background: rgba(34, 197, 94, 0.15); width: 40%; }
.bear .align-line.short2 { background: rgba(34, 197, 94, 0.12); width: 50%; }

.align-note {
  font-size: 0.85rem;
  color: var(--vp-c-text-3);
  text-align: center;
}

.usage-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin: 1.25rem 0;
}
@media (max-width: 640px) { .usage-box { grid-template-columns: 1fr; } }
.usage-item {
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
  border: 1px solid var(--vp-c-border);
}
.usage-item.good { background: rgba(239, 68, 68, 0.04); }
.usage-item.bad { background: rgba(34, 197, 94, 0.04); }
.usage-item strong { display: block; margin-bottom: 0.75rem; font-size: 1rem; }
.usage-item ul { font-size: 0.88rem; }

.emotion-text {
  background: var(--vp-c-bg-soft);
  border-radius: 10px;
  padding: 1.15rem 1.5rem;
  margin: 1.25rem 0;
}
.emotion-text p { margin: 0; font-size: 0.95rem; }

.turn-cards {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1.25rem;
  margin: 1.25rem 0;
}
@media (max-width: 900px) { .turn-cards { grid-template-columns: 1fr; } }

.turn-card {
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
}
.turn-card h4 { margin: 0 0 0.5rem; font-size: 1rem; }
.turn-card p { font-size: 0.87rem; margin-bottom: 0.5rem; }
.turn-tip {
  font-size: 0.83rem !important;
  color: var(--vp-c-brand-1) !important;
  margin-top: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--vp-c-border);
}

.summary-box {
  background: var(--vp-c-bg-soft);
  border: 2px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.5rem 2rem;
  margin: 1.25rem 0;
}
.summary-box p { margin: 0; font-size: 0.95rem; }
</style>
