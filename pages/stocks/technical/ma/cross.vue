<template>
  <div class="ma-cross-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">金叉死叉实战 —— 用对了是利器，用错了是"凶器"</h1>
    <p class="page-intro">
      "金叉买入，死叉卖出"——这可能是股票圈流传最广的口诀之一。但真正用过的人都知道，金叉死叉远没有说的那么简单。用对了，它是趋势跟踪的利器；用错了，<strong>它就是收割小白的高频镰刀</strong>。这一篇把金叉死叉的正确姿势和常见大坑讲透。
    </p>

    <!-- K线 + 均线 金叉死叉演示图 -->
    <ECharts :option="crossChartOption" :height="430" :min-height="380" zoom />

    <div class="callout-tip">
      <strong>图表解读</strong>
      <p>这张图完整演示了<strong>金叉 → 上升趋势 → 死叉 → 下降趋势</strong>的全过程。前半段，<span style="color:#3b82f6;font-weight:bold">MA10（蓝线）</span>从下方上穿 <span style="color:#ef4444;font-weight:bold">MA60（红线）</span>——这就是<strong>金叉</strong>，随后行情展开了一波上升。注意金叉出现时股价已经涨了一段（均线滞后性的体现），但大方向是对的。下半段，MA10 从上方下穿 MA60——这就是<strong>死叉</strong>，随后趋势转弱。注意在震荡区间的假交叉（图中标出）——如果盲目跟随每一次交叉，会在震荡中被反复收割。</p>
    </div>

    <!-- 什么是金叉死叉 -->
    <h2 id="what-is-cross">一、金叉和死叉，到底是什么意思？</h2>

    <div class="cross-intro-grid">
      <div class="cross-intro-card golden">
        <div class="cross-intro-header">
          <span class="cross-emoji">🔥</span>
          <h3>金叉（Golden Cross）</h3>
        </div>
        <p class="cross-definition">短期均线<strong>从下往上</strong>穿过长期均线</p>
        <div class="cross-meaning">
          <p>短期均线代表"最新出现的力量"，长期均线代表"原来的趋势"。短期从下面穿上去，意味着<strong>新的上升力量正在压过旧的趋势</strong>。</p>
          <p>简单理解：短期均线代表着"最近发生的事"，它站到长期均线上面去了，说明<strong>最近的事在往好的方向走</strong>。</p>
        </div>
      </div>
      <div class="cross-intro-card dead">
        <div class="cross-intro-header">
          <span class="cross-emoji">💀</span>
          <h3>死叉（Death Cross）</h3>
        </div>
        <p class="cross-definition">短期均线<strong>从上往下</strong>穿过长期均线</p>
        <div class="cross-meaning">
          <p>短期均线从上面掉下来，跌破了长期均线，意味着<strong>下跌的力量正在取代上涨的力量</strong>。</p>
          <p>简单理解：短期均线掉到长期均线下面去了，说明<strong>最近的情况在恶化</strong>，趋势可能正在转坏。</p>
        </div>
      </div>
    </div>

    <!-- 经典组合 -->
    <h2 id="combos">二、哪两条线交叉最值得看？</h2>

    <p>金叉死叉有无数种组合（MA5穿MA10、MA10穿MA20……），但真正值得关注的只有这三组：</p>

    <table>
      <thead>
        <tr><th>组合</th><th>俗称</th><th>实战价值</th><th>注意</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>MA5 ↑穿 MA10</strong></td>
          <td>短线金叉</td>
          <td>反应最快，适合短线进出</td>
          <td><strong style="color:#ef4444">假信号最多！</strong>震荡市里可能反复交叉，追进去就套、砍出来就涨</td>
        </tr>
        <tr>
          <td><strong>MA5/MA10 ↑穿 MA20</strong></td>
          <td>短期走强信号</td>
          <td>比 MA5 穿 MA10 靠谱一些，短波段参考</td>
          <td>还是偏敏感，建议结合成交量确认</td>
        </tr>
        <tr>
          <td><strong>MA5/MA10 ↑穿 MA60</strong></td>
          <td><strong style="color: var(--vp-c-brand-1);">中期金叉（重点！）</strong></td>
          <td>实战中最有价值的金叉组合。短期成本站上中期成本，说明中期趋势在转多</td>
          <td>滞后但可靠——不会让你买在最低点，但能让你买在"确认过"的位置</td>
        </tr>
      </tbody>
    </table>

    <div class="callout-tip">
      <strong>给小白的选择</strong>
      <p>刚开始看金叉死叉，<strong>只看 MA10 穿 MA60 这一个组合就够了。</strong>这个组合够稳定，假信号少，适合用来把握中期趋势。等他看熟了，再看其他组合。</p>
    </div>

    <!-- 错误用法 -->
    <h2 id="wrong-ways">三、金叉死叉最常见的四个错误用法（踩过坑的来集合）</h2>

    <div class="wrong-cards">
      <div class="wrong-card">
        <span class="wrong-num">坑 1</span>
        <div>
          <h4>看到金叉就追进去，看到死叉就割出来</h4>
          <p>这是最典型的韭菜操作。震荡市中，均线频繁交叉，你跟着每一个信号进进出出——一个月下来交易了十几次，手续费交了一堆，账户还是亏的。<strong>金叉死叉在趋势市中好用，在震荡市中是毒药。</strong></p>
          <p class="wrong-fix">正确姿势：先判断市场是趋势还是震荡。震荡市别用金叉死叉，等趋势出来再说。</p>
        </div>
      </div>
      <div class="wrong-card">
        <span class="wrong-num">坑 2</span>
        <div>
          <h4>金叉买进后，股价反而跌了——觉得被骗了</h4>
          <p>这个"坑"的本质是<strong>没理解均线的滞后性</strong>。金叉出现的时候，往往股价已经涨了一小段了。这时候刚好遇到短期获利盘回吐，股价短暂回调——你就觉得"金叉不管用"。但拉长来看，金叉后的趋势是对的。</p>
          <p class="wrong-fix">正确姿势：金叉不是精确的买点，它是告诉你趋势的方向。允许它回踩，只要不跌回金叉点以下就行。</p>
        </div>
      </div>
      <div class="wrong-card">
        <span class="wrong-num">坑 3</span>
        <div>
          <h4>只盯着金叉死叉，完全不看整体趋势</h4>
          <p>在强烈的上升趋势中，偶尔出现一个小级别的死叉（比如 MA5 下穿 MA10），大概率只是<strong>短期的调整</strong>，而不是趋势反转。如果你在这时候卖掉，很可能就卖在了起飞前。反过来，在强烈的下跌趋势中，偶尔出现一个金叉，也更可能是"下跌中继"。</p>
          <p class="wrong-fix">正确姿势：金叉死叉要放在<strong>大趋势背景下</strong>看。牛市中的死叉可能是上车机会，熊市中的金叉可能是逃命机会。</p>
        </div>
      </div>
      <div class="wrong-card">
        <span class="wrong-num">坑 4</span>
        <div>
          <h4>金叉出现后持有不动，等死叉出现才卖</h4>
          <p>从金叉到死叉，中间可能已经坐了一轮过山车——涨了 20% 没走，又跌回来甚至浮亏了。死叉出现的时候，利润已经回吐了一大半。<strong>金叉告诉你什么时候进，但不代表你要等到死叉才出。</strong></p>
          <p class="wrong-fix">正确姿势：金叉进场，但用其他方式出场——比如跌破 MA20 或 MA60 就减仓，而不是死等死叉。</p>
        </div>
      </div>
    </div>

    <!-- 正确用法 -->
    <h2 id="right-ways">四、金叉死叉的正确打开方式</h2>

    <p>上面说的四个坑，其实都指向同一个核心问题：<strong>不要孤立地用金叉死叉做买卖决策。</strong>正确的方法是把它们当作一个"信号系统"的一部分：</p>

    <div class="right-steps">
      <div class="right-step">
        <span class="step-badge">Step 1</span>
        <p>先看大趋势——MA60 向上还是向下？向上才考虑做多，向下就别急着进场。</p>
      </div>
      <div class="right-step">
        <span class="step-badge">Step 2</span>
        <p>再看成交量——金叉出现的当天或第二天，有没有放量？<strong>无量金叉是假信号的概率很高。</strong></p>
      </div>
      <div class="right-step">
        <span class="step-badge">Step 3</span>
        <p>最后看金叉——大趋势向上 + 放量 + 金叉，三个条件都满足，胜率大幅提高。</p>
      </div>
      <div class="right-step">
        <span class="step-badge">Step 4</span>
        <p>进场后设止损——止损位可以放在金叉点下方 3%，或者被穿的那条长期均线下方。破了就走，不破就拿。</p>
      </div>
    </div>

    <div class="highlight-box">
      <h3>金叉的正确心态</h3>
      <p>金叉不是告诉你"最低点到了"，而是告诉你<strong>"趋势的军号已经吹响了"</strong>。你没赶上第一波没关系——确认后跟进，吃中间最肥美的那一段，比抢跑被套要舒服得多。</p>
      <p>死叉也是一样——它不是让你卖在最高点，而是提醒你<strong>"风已经转向了"</strong>，该收手了。</p>
    </div>

    <div class="summary-box">
      <p><strong>金叉死叉的终极用法：</strong></p>
      <p>把它当作趋势的"确认章"——大趋势往上 + 金叉 = 确认这波行情有真金白银在推动。大趋势往下 + 死叉 = 确认这波下跌不是假摔。</p>
      <p>别把它当圣杯，也别把它当废物。<strong>工具没有错，错的是用工具的人不会看场合。</strong></p>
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
  { id: 'title', title: '金叉死叉实战', level: 1 },
  { id: 'what-is-cross', title: '什么是金叉死叉', level: 2 },
  { id: 'combos', title: '哪组交叉最值得看', level: 2 },
  { id: 'wrong-ways', title: '四个错误用法', level: 2 },
  { id: 'right-ways', title: '正确打开方式', level: 2 },
]

// ---- K线 + 均线 金叉死叉演示图 ----
// 完整演示：底部 → 金叉 → 上涨 → 震荡假信号 → 死叉 → 下跌
const crossDates = Array.from({ length: 130 }, (_, i) => {
  const d = new Date()
  d.setDate(d.getDate() - (129 - i))
  return `${d.getMonth() + 1}-${String(d.getDate()).padStart(2, '0')}`
})

const crossData = (() => {
  const ohlc: OhlcPoint[] = []
  let price = 30

  // 阶段1（0-24）：底部震荡下跌到筑底，价格从30跌到24再企稳
  for (let i = 0; i < 25; i++) {
    const phase = i < 12 ? -0.5 : 0.1
    const open = price
    const close = +(open + phase + (Math.random() - 0.45) * 1.2).toFixed(2)
    const high = +(Math.max(open, close) + 0.6).toFixed(2)
    const low = +(Math.min(open, close) - 0.7).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  // 阶段2（25-35）：金叉区域 — 价格开始上涨，MA10上穿MA60
  for (let i = 0; i < 11; i++) {
    const trend = 0.55 + Math.random() * 0.55
    const open = price
    const close = +(open + trend + (Math.random() - 0.3) * 0.8).toFixed(2)
    const high = +(Math.max(open, close) + 0.7).toFixed(2)
    const low = +(Math.min(open, close) - 0.5).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  // 阶段3（36-55）：金叉后上涨行情加速
  for (let i = 0; i < 20; i++) {
    const trend = 0.6 + Math.random() * 0.6
    const open = price
    const close = +(open + trend + (Math.random() - 0.35) * 1).toFixed(2)
    const high = +(Math.max(open, close) + 0.9).toFixed(2)
    const low = +(Math.min(open, close) - 0.6).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  // 阶段4（56-75）：高位震荡 — 多次假信号（MA5反复穿越MA10但不破MA60）
  for (let i = 0; i < 20; i++) {
    const change = (Math.random() - 0.48) * 3
    const open = price
    const close = +(open + change).toFixed(2)
    const clamped = Math.max(42, Math.min(52, close))
    const high = +(Math.max(open, clamped) + 1).toFixed(2)
    const low = +(Math.min(open, clamped) - 1).toFixed(2)
    ohlc.push([open, clamped, high, low])
    price = clamped
  }

  // 阶段5（76-85）：开始走弱，高位筑顶
  for (let i = 0; i < 10; i++) {
    const change = (Math.random() - 0.55) * 2.5
    const open = price
    const close = +(open + change).toFixed(2)
    const high = +(Math.max(open, close) + 0.8).toFixed(2)
    const low = +(Math.min(open, close) - 0.8).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  // 阶段6（86-100）：死叉区域 — 加速下跌，MA10下穿MA60
  for (let i = 0; i < 15; i++) {
    const trend = -0.8 - Math.random() * 0.7
    const open = price
    const close = +(open + trend + (Math.random() - 0.3) * 1).toFixed(2)
    const high = +(Math.max(open, close) + 0.7).toFixed(2)
    const low = +(Math.min(open, close) - 1).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  // 阶段7（101-129）：死叉后持续下跌，反弹无力
  for (let i = 0; i < 29; i++) {
    const trend = -0.35 - Math.random() * 0.45
    const open = price
    const close = +(open + trend + (Math.random() - 0.4) * 0.9).toFixed(2)
    const high = +(Math.max(open, close) + 0.5).toFixed(2)
    const low = +(Math.min(open, close) - 0.8).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  return ohlc
})()

const crossChartOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const gridColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'

  const closes = crossData.map(d => d[1])
  const ma10 = calcMA(closes, 10)
  const ma60 = calcMA(closes, 60)

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    legend: {
      data: ['K线', 'MA10', 'MA60'],
      top: 4,
      textStyle: { color: axisLabelColor, fontSize: 11 },
      itemWidth: 18,
      itemHeight: 2,
    },
    grid: { left: '8%', right: '3%', top: '8%', bottom: '16%' },
    xAxis: {
      type: 'category',
      data: crossDates,
      axisLine: { lineStyle: { color: '#334155' } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 10, interval: 14 },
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
        data: crossData,
        itemStyle: {
          color: '#ef4444',
          color0: '#22c55e',
          borderColor: '#ef4444',
          borderColor0: '#22c55e',
        },
        // 标注金叉死叉区域
        markArea: {
          silent: true,
          data: [
            [
              { xAxis: crossDates[25], itemStyle: { color: 'rgba(239,68,68,0.06)' } },
              { xAxis: crossDates[35], label: { show: true, position: 'insideTop', formatter: '🔥 金叉', color: '#ef4444', fontSize: 12, fontWeight: 'bold' } },
            ],
            [
              { xAxis: crossDates[86], itemStyle: { color: 'rgba(34,197,94,0.06)' } },
              { xAxis: crossDates[100], label: { show: true, position: 'insideBottom', formatter: '💀 死叉', color: '#22c55e', fontSize: 12, fontWeight: 'bold' } },
            ],
            [
              { xAxis: crossDates[56], itemStyle: { color: 'rgba(245,184,46,0.04)' } },
              { xAxis: crossDates[75], label: { show: true, position: 'insideTop', formatter: '震荡区·假信号', color: '#f5b82e', fontSize: 10 } },
            ],
          ],
        },
        z: 5,
      },
      {
        name: 'MA10',
        type: 'line',
        data: ma10,
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#3b82f6', width: 1.5 },
        z: 10,
      },
      {
        name: 'MA60',
        type: 'line',
        data: ma60,
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#ef4444', width: 2 },
        z: 9,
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

.cross-intro-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin: 1.25rem 0;
}
@media (max-width: 640px) { .cross-intro-grid { grid-template-columns: 1fr; } }

.cross-intro-card {
  border-radius: 12px;
  padding: 1.5rem;
  border: 1px solid var(--vp-c-border);
}
.cross-intro-card.golden { background: rgba(239, 68, 68, 0.04); }
.cross-intro-card.dead { background: rgba(34, 197, 94, 0.04); }

.cross-intro-header { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; }
.cross-intro-header h3 { margin: 0; font-size: 1.05rem; }
.cross-emoji { font-size: 1.3rem; }

.cross-definition {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--vp-c-text-3);
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--vp-c-border);
  margin-bottom: 0.75rem;
}
.cross-meaning p { font-size: 0.87rem; margin-bottom: 0.5rem; }

.wrong-cards {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 1.25rem 0;
}
.wrong-card {
  display: flex;
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  border-left: 3px solid #ef4444;
}
.wrong-num {
  flex-shrink: 0;
  font-size: 0.85rem;
  font-weight: 800;
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
  padding: 0.15rem 0.6rem;
  border-radius: 4px;
  height: fit-content;
}
.wrong-card h4 { margin: 0 0 0.35rem; font-size: 1rem; }
.wrong-card p { font-size: 0.87rem; margin-bottom: 0.35rem; }
.wrong-fix {
  font-weight: 600;
  color: var(--vp-c-brand-1) !important;
  padding-top: 0.5rem;
  border-top: 1px solid var(--vp-c-border);
  margin-top: 0.5rem !important;
}

.right-steps {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 1.25rem 0;
  background: var(--vp-c-bg-soft);
  border: 2px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.5rem;
}
.right-step {
  display: flex;
  gap: 0.75rem;
  align-items: baseline;
}
.step-badge {
  flex-shrink: 0;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
}
.right-step p { margin: 0; font-size: 0.9rem; }

.highlight-box {
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
  padding: 1.5rem;
  margin: 1.25rem 0;
  border: 1px solid var(--vp-c-border);
}
.highlight-box h3 { margin: 0 0 0.5rem; font-size: 1.05rem; }
.highlight-box p { font-size: 0.9rem; margin-bottom: 0.5rem; }

.summary-box {
  background: var(--vp-c-bg-soft);
  border: 2px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.5rem 2rem;
  margin: 1.25rem 0;
}
.summary-box p { margin: 0 0 0.5rem; font-size: 0.95rem; }
</style>
