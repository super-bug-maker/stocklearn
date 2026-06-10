<template>
  <div class="ma-support-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">均线的支撑与压力 —— 找买点卖点，其实没那么难</h1>
    <p class="page-intro">
      最让人头疼的问题：<strong>什么时候买？什么时候卖？</strong>均线给出了一个简单到不敢相信的答案——均线本身，就是天然的支撑位和压力位。掌握了它，买点和卖点就不再是靠感觉瞎猜。
    </p>

    <!-- K线 + 均线 支撑压力图 -->
    <ECharts :option="supportChartOption" :height="420" :min-height="380" zoom />

    <div class="callout-tip">
      <strong>图表解读</strong>
      <p>这张图完美演示了均线<strong>"支撑—跌破—变压力"</strong>的完整轮回：前半段，股价在上行过程中三次回踩 <span style="color:#a855f7;font-weight:bold">MA20（紫线）</span> 都被稳稳托住——这就是均线在发挥<strong>支撑</strong>作用。中间股价高位见顶后放量跌破 MA20，支撑宣告失守。后半段，股价反弹回到 MA20 附近时，之前的"地板"变成了"天花板"——均线从支撑变成了<strong>压力</strong>，把反弹死死压住。这就是均线撑压互换的经典演绎。</p>
    </div>

    <!-- 为什么有支撑压力 -->
    <h2 id="why-support">一、为什么均线会有"撑"和"压"的力量？</h2>

    <p>这不是什么神秘玄学，背后有非常现实的原因：</p>

    <div class="explain-box">
      <div class="explain-row">
        <div class="explain-label">🛡️ 支撑的原理</div>
        <div class="explain-text">
          <p>均线代表了 N 天内的平均成本。当股价从上方跌回均线附近时：</p>
          <ul>
            <li>还没上车的人觉得："之前涨的时候没买到，现在回到均线了，赶紧上车"</li>
            <li>已经买了的人觉得："跌到均线了，再跌就亏了，我加点仓摊低成本"</li>
            <li>两股买入力量汇在一起 → <strong>股价在这里被撑住</strong></li>
          </ul>
        </div>
      </div>
      <div class="explain-row">
        <div class="explain-label">🧱 压力的原理</div>
        <div class="explain-text">
          <p>当股价从下方涨回均线附近时：</p>
          <ul>
            <li>之前在均线附近被套的人想："终于回本了，赶紧跑！"</li>
            <li>刚买入的人想："涨到均线了，赚了点，先落袋为安"</li>
            <li>两股卖出力量汇在一起 → <strong>股价在这里被压住</strong></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="callout-tip">
      <strong>一句话理解</strong>
      <p>均线的支撑和压力，本质上就是一群人"在那个位置做了同一个决定"。人越多，那个位置的力量就越强。</p>
    </div>

    <!-- 哪条线最强 -->
    <h2 id="which-line">二、哪条均线的支撑/压力最强？</h2>

    <p>不是所有均线的"撑压"都一样厉害，有一个规律：<strong>周期越长，力量越大。</strong></p>

    <table>
      <thead>
        <tr><th>均线</th><th>支撑/压力强度</th><th>说明</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>MA5</td>
          <td>⭐ 弱</td>
          <td>太敏感，容易被突破。适合看日内或一两天的走势，不适合作为买卖决策的唯一依据。</td>
        </tr>
        <tr>
          <td>MA10</td>
          <td>⭐⭐ 较弱</td>
          <td>稍微稳定一些，强势股回调到 MA10 经常是短线机会。</td>
        </tr>
        <tr>
          <td>MA20</td>
          <td>⭐⭐⭐ 中等</td>
          <td>一个月成本线，短线波段的重要参考。有效跌破 MA20，短期趋势转弱。</td>
        </tr>
        <tr>
          <td>MA60</td>
          <td>⭐⭐⭐⭐ 强</td>
          <td><strong style="color: var(--vp-c-brand-1);">实战中最重要的支撑/压力线。</strong>股价在 MA60 上方、回调到 MA60 不破，是经典的中期买点。反之，反弹到 MA60 过不去，是经典的中期卖点。</td>
        </tr>
        <tr>
          <td>MA120</td>
          <td>⭐⭐⭐⭐⭐ 很强</td>
          <td>半年线，大资金的"底线"。牛市中跌到这里是难得的黄金坑；熊市中涨到这里是最难突破的天花板。</td>
        </tr>
        <tr>
          <td>MA250</td>
          <td>⭐⭐⭐⭐⭐⭐ 最强</td>
          <td>"年线争夺战"是 A 股每年都要上演的戏码。站上年线，全市场情绪转多；跌破年线，恐慌情绪蔓延。年线位置是媒体、机构、散户都在盯的位置。</td>
        </tr>
      </tbody>
    </table>

    <!-- 实战买点 -->
    <h2 id="buy-points">三、用均线找买点——三种经典模式</h2>

    <div class="buy-patterns">
      <div class="pattern-card">
        <span class="pattern-num">01</span>
        <div>
          <h4>回踩不破 —— 最可靠的买点</h4>
          <p>上升趋势中，股价从均线上方回落到均线附近，<strong>碰到均线就弹回去</strong>，而且成交量在回踩时缩量、反弹时放量。这就是经典的"回踩确认"——市场用真金白银告诉你，这条均线的支撑是有效的。</p>
          <p class="pattern-rule">买点：回踩触线反弹，第二天确认不破 + 放量，买入。止损：设在均线下方 3%。</p>
        </div>
      </div>
      <div class="pattern-card">
        <span class="pattern-num">02</span>
        <div>
          <h4>放量站上均线 —— 右侧确认买点</h4>
          <p>股价从均线下方放量突破，<strong>收盘价站稳在均线之上</strong>。这不是一天的假突破，而是连续两三天都在均线上方运行。均线也从走平开始微微上翘。</p>
          <p class="pattern-rule">买点：站上均线 + 放量 + 均线翘头，三个条件凑齐了进场。这就是右侧交易的标准姿势。</p>
        </div>
      </div>
      <div class="pattern-card">
        <span class="pattern-num">03</span>
        <div>
          <h4>双均线叠加支撑 —— 最强买点</h4>
          <p>股价同时回踩两条均线（比如 MA20 和 MA60 靠得很近），<strong>双重支撑叠加</strong>，这种位置的支撑力量比单均线强得多，反弹的概率和力度都更大。</p>
          <p class="pattern-rule">买点：两条均线接近粘合形成"均线束"，股价回落到这个区域企稳反弹，是加仓的绝佳时机。</p>
        </div>
      </div>
    </div>

    <!-- 实战卖点 -->
    <h2 id="sell-points">四、用均线找卖点——三个避险信号</h2>

    <div class="buy-patterns sell">
      <div class="pattern-card">
        <span class="pattern-num">01</span>
        <div>
          <h4>反弹不过均线 —— 逃命的机会</h4>
          <p>下跌趋势中，股价从均线下方反弹到均线附近，<strong>碰到均线就被打回来</strong>。这是经典的"反弹确认压力"——均线把股价死死压住，每反弹一次就湮灭一次多头的希望。</p>
          <p class="pattern-rule sell-rule">卖点：反弹碰到均线没过去，第二天低开或冲高回落，果断走人。别犹豫。</p>
        </div>
      </div>
      <div class="pattern-card">
        <span class="pattern-num">02</span>
        <div>
          <h4>有效跌破均线 —— 止损信号</h4>
          <p>股价跌破重要均线（尤其是 MA20 和 MA60），而且<strong>连续两三天都在均线下方运行</strong>，均线开始走平甚至拐头。这不是"假跌破洗盘"——这是真的在走弱。</p>
          <p class="pattern-rule sell-rule">卖点：跌破 MA20 减半仓，跌破 MA60 清仓。不要赌它会回来，等它真的回来再买回来也不晚。</p>
        </div>
      </div>
      <div class="pattern-card">
        <span class="pattern-num">03</span>
        <div>
          <h4>高位远离均线 —— 分批止盈</h4>
          <p>股价远远抛离均线（比如股价比 MA20 高出 15% 以上），这叫"乖离率过大"。均线像一根橡皮筋，拉得太远就会被弹回来。这不是说马上就要跌，但<strong>利润已经跑得太快了</strong>。</p>
          <p class="pattern-rule sell-rule">卖点：分批止盈。涨到远离均线 15% 卖三分之一，20% 再卖三分之一，留一部分吃最后的鱼尾。</p>
        </div>
      </div>
    </div>

    <!-- 最重要的原则 -->
    <h2 id="key-rule">五、最重要的一个原则：撑住了就是撑，破了就是压</h2>

    <p>均线分析中有一个<strong>最最核心的规律</strong>，学会了就一通百通：</p>

    <div class="role-switch">
      <div class="role-step">
        <span class="role-icon">🟢</span>
        <p><strong>支撑位一旦被有效跌破，它就会变成压力位。</strong><br/>之前在这个位置买入的人全部被套，下次股价涨回来的时候，他们想的第一件事就是"解套跑路"。</p>
      </div>
      <div class="role-arrow">⇅</div>
      <div class="role-step">
        <span class="role-icon">🔴</span>
        <p><strong>压力位一旦被有效突破，它就会变成支撑位。</strong><br/>之前在这个位置卖出的人全部踏空，下次股价跌回来的时候，他们想的第一件事就是"终于能补票上车了"。</p>
      </div>
    </div>

    <div class="emotion-box">
      <p>这个"角色的互换"是技术分析中最让人着迷的现象之一。它没有复杂的公式，但它完美地诠释了群体心理在市场中是如何运作的。回头看上面那张 K 线+均线图——前半段 MA20 是支撑，后半段 MA20 变成压力——你亲眼看到了这个规律的演绎。</p>
    </div>

    <div class="summary-box">
      <p>支撑和压力不是绝对的，没有任何一条均线是"不可能跌破"或者"不可能突破"的。但均线给了你一个<strong>明确的参照系</strong>——有了参照系，你的买卖决策就不再是瞎子摸象，而是有据可依。</p>
      <p class="last-word">买在支撑附近，卖在压力附近。不追高，不恐慌。这就够了。</p>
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
  { id: 'title', title: '支撑与压力', level: 1 },
  { id: 'why-support', title: '为什么有支撑和压力', level: 2 },
  { id: 'which-line', title: '哪条均线最强', level: 2 },
  { id: 'buy-points', title: '用均线找买点', level: 2 },
  { id: 'sell-points', title: '用均线找卖点', level: 2 },
  { id: 'key-rule', title: '最重要的原则', level: 2 },
]

// ---- K线 + 均线 支撑压力演示图 ----
// 完整演示：上升趋势中MA20支撑 → 跌破MA20 → 反弹被MA20压制
const supportDates = Array.from({ length: 70 }, (_, i) => {
  const d = new Date()
  d.setDate(d.getDate() - (69 - i))
  return `${d.getMonth() + 1}-${String(d.getDate()).padStart(2, '0')}`
})

const supportData = (() => {
  const ohlc: OhlcPoint[] = []
  let price = 28

  // 阶段1（0-18）：稳步上涨，MA20 持续上行
  for (let i = 0; i < 19; i++) {
    const trend = 0.4 + Math.random() * 0.5
    const open = price
    const close = +(open + trend + (Math.random() - 0.36) * 0.9).toFixed(2)
    const high = +(Math.max(open, close) + Math.random() * 0.7).toFixed(2)
    const low = +(Math.min(open, close) - Math.random() * 0.5).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  // 阶段2（19-24）：第一次回踩 MA20 不破（支撑验证 #1）
  ohlc.push([40.5, 38.3, 41.0, 38.0])
  ohlc.push([38.5, 37.2, 39.0, 37.0])
  ohlc.push([37.0, 39.5, 39.8, 36.8])  // 触MA20反弹
  ohlc.push([39.5, 41.2, 41.5, 39.2])
  ohlc.push([41.5, 40.3, 42.0, 40.0])
  ohlc.push([40.0, 42.0, 42.3, 39.8])
  price = 42.0

  // 阶段3（25-32）：继续上涨后第二次回踩 MA20（支撑验证 #2）
  for (let i = 0; i < 5; i++) {
    const trend = 0.5 + Math.random() * 0.4
    const open = price
    const close = +(open + trend).toFixed(2)
    ohlc.push([open, close, +(close + 0.7).toFixed(2), +(open - 0.5).toFixed(2)])
    price = close
  }
  ohlc.push([47.5, 46.0, 47.8, 45.5])
  ohlc.push([46.2, 44.8, 46.5, 44.5])  // 触MA20
  ohlc.push([44.5, 46.8, 47.0, 44.3])  // 反弹
  price = 46.8

  // 阶段4（33-38）：加速上涨后第三次回踩（支撑验证 #3）
  for (let i = 0; i < 3; i++) {
    const trend = 0.7 + Math.random() * 0.6
    const open = price
    const close = +(open + trend).toFixed(2)
    ohlc.push([open, close, +(close + 0.9).toFixed(2), +(open - 0.5).toFixed(2)])
    price = close
  }
  ohlc.push([51.5, 49.8, 52.0, 49.3])  // 回踩
  ohlc.push([49.5, 52.2, 52.5, 49.2])  // 反弹
  price = 52.2

  // 阶段5（39-43）：高位筑顶，开始走弱
  ohlc.push([52.5, 53.8, 54.5, 52.0])
  ohlc.push([54.0, 52.0, 54.5, 51.5])
  ohlc.push([52.5, 50.5, 53.0, 50.0])
  ohlc.push([50.0, 48.0, 50.8, 47.5])  // 开始跌破MA20
  ohlc.push([48.5, 46.0, 49.0, 45.5])  // 确认跌破
  price = 46.0

  // 阶段6（44-55）：继续下跌，MA20 拐头向下
  for (let i = 0; i < 12; i++) {
    const trend = -0.5 - Math.random() * 0.5
    const open = price
    const close = +(open + trend).toFixed(2)
    const high = +(Math.max(open, close) + 0.6).toFixed(2)
    const low = +(Math.min(open, close) - 0.8).toFixed(2)
    ohlc.push([open, close, high, low])
    price = close
  }

  // 阶段7（56-69）：反弹到 MA20 附近被压制（压力验证 × 多次）
  // 第一次反弹被压
  for (let i = 0; i < 4; i++) {
    ohlc.push([price, +(price + 0.8).toFixed(2), +(price + 1.2).toFixed(2), +(price - 0.3).toFixed(2)])
    price = +(price + 0.8).toFixed(2)
  }
  ohlc.push([price, +(price - 0.3).toFixed(2), +(price + 0.5).toFixed(2), +(price - 0.8).toFixed(2)])  // 碰到MA20被打回
  ohlc.push([+(price - 0.3), +(price - 1.2).toFixed(2), +(price - 0.1).toFixed(2), +(price - 1.8).toFixed(2)])
  price = +(price - 1.2).toFixed(2)
  // 继续下行
  for (let i = 0; i < 3; i++) {
    ohlc.push([price, +(price - 0.6).toFixed(2), +(price + 0.2).toFixed(2), +(price - 1).toFixed(2)])
    price = +(price - 0.6).toFixed(2)
  }
  // 第二次反弹再次被压
  for (let i = 0; i < 3; i++) {
    ohlc.push([price, +(price + 0.7).toFixed(2), +(price + 1.1).toFixed(2), +(price - 0.2).toFixed(2)])
    price = +(price + 0.7).toFixed(2)
  }
  ohlc.push([price, +(price - 0.5).toFixed(2), +(price + 0.4).toFixed(2), +(price - 1).toFixed(2)])
  price = +(price - 0.5).toFixed(2)
  ohlc.push([price, +(price - 1).toFixed(2), +(price + 0.2).toFixed(2), +(price - 1.5).toFixed(2)])

  return ohlc
})()

const supportChartOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const gridColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'

  const closes = supportData.map(d => d[1])
  const ma20 = calcMA(closes, 20)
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
      data: ['K线', 'MA20', 'MA60'],
      top: 4,
      textStyle: { color: axisLabelColor, fontSize: 11 },
      itemWidth: 18,
      itemHeight: 2,
    },
    grid: { left: '8%', right: '3%', top: '8%', bottom: '16%' },
    xAxis: {
      type: 'category',
      data: supportDates,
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
        data: supportData,
        itemStyle: {
          color: '#ef4444',
          color0: '#22c55e',
          borderColor: '#ef4444',
          borderColor0: '#22c55e',
        },
        // 标注关键区域
        markArea: {
          silent: true,
          data: [
            [
              { xAxis: supportDates[19], itemStyle: { color: 'rgba(239,68,68,0.04)' } },
              { xAxis: supportDates[24], label: { show: true, position: 'insideTop', formatter: '回踩支撑①', color: axisLabelColor, fontSize: 10 } },
            ],
            [
              { xAxis: supportDates[31], itemStyle: { color: 'rgba(239,68,68,0.04)' } },
              { xAxis: supportDates[33], label: { show: true, position: 'insideTop', formatter: '支撑②', color: axisLabelColor, fontSize: 10 } },
            ],
            [
              { xAxis: supportDates[37], itemStyle: { color: 'rgba(239,68,68,0.04)' } },
              { xAxis: supportDates[39], label: { show: true, position: 'insideTop', formatter: '支撑③', color: axisLabelColor, fontSize: 10 } },
            ],
            [
              { xAxis: supportDates[58], itemStyle: { color: 'rgba(34,197,94,0.04)' } },
              { xAxis: supportDates[61], label: { show: true, position: 'insideTop', formatter: '反弹被压①', color: axisLabelColor, fontSize: 10 } },
            ],
            [
              { xAxis: supportDates[65], itemStyle: { color: 'rgba(34,197,94,0.04)' } },
              { xAxis: supportDates[68], label: { show: true, position: 'insideTop', formatter: '被压②', color: axisLabelColor, fontSize: 10 } },
            ],
          ],
        },
        z: 5,
      },
      {
        name: 'MA20',
        type: 'line',
        data: ma20,
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#a855f7', width: 1.8 },
        z: 10,
      },
      {
        name: 'MA60',
        type: 'line',
        data: ma60,
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#ef4444', width: 1.5, type: 'dashed' },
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

.explain-box {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1.25rem 0;
}
.explain-row {
  display: flex;
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
}
.explain-label {
  flex-shrink: 0;
  font-weight: 700;
  font-size: 0.95rem;
  min-width: 120px;
}
.explain-text p { margin-bottom: 0.5rem; }
.explain-text ul, .explain-text p { font-size: 0.88rem; }

.buy-patterns {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 1.25rem 0;
}
.pattern-card {
  display: flex;
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  border-left: 3px solid #ef4444;
}
.sell .pattern-card { border-left-color: #22c55e; }
.pattern-num {
  flex-shrink: 0;
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--vp-c-brand-1);
  opacity: 0.5;
}
.pattern-card h4 { margin: 0 0 0.35rem; font-size: 1rem; }
.pattern-card p { font-size: 0.87rem; margin-bottom: 0.35rem; }
.pattern-rule {
  font-weight: 700;
  color: var(--vp-c-brand-1) !important;
  padding-top: 0.5rem;
  border-top: 1px solid var(--vp-c-border);
  margin-top: 0.5rem !important;
}
.sell-rule { color: var(--vp-c-text-3) !important; }

.role-switch {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 1.25rem 0;
  background: var(--vp-c-bg-soft);
  border: 2px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.5rem 2rem;
}
.role-step { display: flex; gap: 0.75rem; align-items: flex-start; }
.role-step p { margin: 0; font-size: 0.92rem; }
.role-icon { flex-shrink: 0; font-size: 1.2rem; margin-top: 0.1rem; }
.role-arrow {
  text-align: center;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  padding: 0.25rem 0;
}

.emotion-box {
  background: var(--vp-c-bg-soft);
  border-radius: 10px;
  padding: 1.15rem 1.5rem;
  margin: 1.25rem 0;
}
.emotion-box p { margin: 0; font-size: 0.92rem; }

.summary-box {
  background: var(--vp-c-bg-soft);
  border: 2px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.5rem 2rem;
  margin: 1.25rem 0;
}
.summary-box p { margin: 0 0 0.75rem; font-size: 0.95rem; }
.summary-box .last-word {
  font-size: 1.1rem;
  color: var(--vp-c-brand-1);
  margin-top: 1rem;
  font-weight: 700;
}
</style>
