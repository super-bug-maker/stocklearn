<template>
  <div class="volume-divergence-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">量价背离 —— 顶部逃顶、底部抄底的核心信号</h1>
    <p class="page-intro">
      量价背离是技术分析中<strong>准确率最高</strong>的顶底判断方法之一。它的逻辑很简单：价格和成交量本该同步运行，当它们"各走各的"时，就说明当前的趋势<strong>缺乏资金支撑</strong>，随时可能反转。学会识别量价背离，你就能在顶部及时逃命、在底部敢于抄底。
    </p>

    <!-- 什么是量价背离 -->
    <h2 id="what-is-divergence">什么是量价背离？</h2>

    <p>量价背离，简单说就是<strong>价格和成交量方向不一致</strong>。健康的上涨应该是价涨量增（越涨越有人买），健康的下跌应该是价跌量缩（越跌越没人卖）。当这种正常关系被打破时，就形成了背离。</p>

    <div class="diverge-types">
      <div class="diverge-type top">
        <div class="type-icon">顶背离</div>
        <div class="type-desc">
          <p><strong>价格创新高，但成交量反而萎缩</strong></p>
          <p>说明推动价格上涨的资金力量在减弱。虽然股价还在涨，但已经是"虚涨"——主力不再投入真金白银，只是在用少量资金维持股价。</p>
        </div>
      </div>
      <div class="diverge-type bottom">
        <div class="type-icon">底背离</div>
        <div class="type-desc">
          <p><strong>价格创新低，但成交量反而放大</strong></p>
          <p>说明有资金在低位积极接盘。虽然股价还在跌，但已经有聪明的钱在悄悄进场。抛售的人在减少，抄底的人在增加。</p>
        </div>
      </div>
    </div>

    <!-- 顶背离 -->
    <h2 id="top-divergence">顶背离 —— 逃顶的核心信号</h2>

    <p>顶背离出现在股价的<strong>上涨末期</strong>，是最重要的逃顶信号之一。它能帮你在大跌之前从容离场，而不是等跌了才后悔。</p>

    <h3 id="top-how">顶背离是怎么形成的？</h3>

    <div class="process-box">
      <div class="process-step">
        <span class="step-label">第一阶段</span>
        <p>股价从低位上涨，放量突破，量价同步——这是健康的上涨阶段，可以安心持股。</p>
      </div>
      <div class="process-arrow">&#8595;</div>
      <div class="process-step">
        <span class="step-label">第二阶段</span>
        <p>股价继续创新高，但成交量开始<strong>跟不上</strong>了。价格涨了10%，但成交量只增加了5%。量价开始出现裂痕。</p>
      </div>
      <div class="process-arrow">&#8595;</div>
      <div class="process-step">
        <span class="step-label">第三阶段</span>
        <p>股价再次创新高，但成交量<strong>明显萎缩</strong>，远低于第一阶段的量能。这说明主力已经不再投入资金推动股价，他们可能在悄悄出货。</p>
      </div>
      <div class="process-arrow">&#8595;</div>
      <div class="process-step danger">
        <span class="step-label">第四阶段</span>
        <p>股价冲高回落，开始放量下跌。顶背离完成，趋势反转确认。<strong>这是最后的离场机会。</strong></p>
      </div>
    </div>

    <h3 id="top-signal">顶背离的识别要点</h3>

    <div class="char-box red-bg">
      <ul>
        <li><strong>连续两次以上的背离信号最强</strong>：股价两次创新高，但成交量两次都比前一次低，这是最可靠的顶部信号</li>
        <li><strong>背离的时间跨度越长越可靠</strong>：日线级别的顶背离比分钟级别的更有参考价值</li>
        <li><strong>配合K线形态</strong>：如果顶背离的同时出现黄昏之星、乌云盖顶等见顶K线形态，卖出信号的确定性大大增强</li>
        <li><strong>配合MACD</strong>：如果MACD也同时出现顶背离（股价新高但MACD柱子变低），双重背离确认是极强的卖出信号</li>
      </ul>
    </div>

    <div class="callout-warning">
      <strong>特别注意</strong>
      <p>顶背离不代表股价马上就跌。有时背离出现后，股价还能再涨一段（主力最后的拉高出货）。但背离是一个越来越强的警报——背离次数越多，离顶部越近。建议在第一次顶背离时开始减仓，第二次顶背离时大幅减仓。</p>
    </div>

    <ECharts :option="topDivergenceOption" zoom />
    <p class="chart-note">顶背离：股价三次创新高（红线标记），但成交量三次都比前一次低——价格在涨但推动上涨的资金越来越少。这是典型的"虚涨"，是顶部预警信号。</p>

    <!-- 底背离 -->
    <h2 id="bottom-divergence">底背离 —— 抄底的核心信号</h2>

    <p>底背离出现在股价的<strong>下跌末期</strong>，是最可靠的抄底信号。当你看到价格还在跌但量已经不再配合时，说明下跌的力量在衰竭。</p>

    <h3 id="bottom-how">底背离是怎么形成的？</h3>

    <div class="process-box">
      <div class="process-step">
        <span class="step-label">第一阶段</span>
        <p>股价加速下跌，成交量放大——恐慌盘涌出。这时的下跌是"实跌"，不宜抄底。</p>
      </div>
      <div class="process-arrow">&#8595;</div>
      <div class="process-step">
        <span class="step-label">第二阶段</span>
        <p>股价继续下跌创新低，但<strong>成交量开始缩小</strong>。抛售的人减少了，空方力量在衰减。这就是第一次底背离信号。</p>
      </div>
      <div class="process-arrow">&#8595;</div>
      <div class="process-step">
        <span class="step-label">第三阶段</span>
        <p>股价再次创新低（或接近前低），但<strong>成交量极度萎缩</strong>。这说明想卖的人都卖完了，市场上已经没有多少抛压。底背离确认。</p>
      </div>
      <div class="process-arrow">&#8595;</div>
      <div class="process-step good">
        <span class="step-label">第四阶段</span>
        <p>股价开始温和放量上涨。底部确认，趋势反转。<strong>这是较好的入场时机。</strong></p>
      </div>
    </div>

    <h3 id="bottom-signal">底背离的识别要点</h3>

    <div class="char-box green-bg">
      <ul>
        <li><strong>底背离出现后不一定立刻涨</strong>：底部是一个区域，不是一个点。底背离只是告诉你"天快亮了"，但太阳什么时候出来需要等确认信号</li>
        <li><strong>放量反弹是确认信号</strong>：底背离之后，如果出现一根放量阳线（最好是中阳线以上），是底部确认的强烈信号</li>
        <li><strong>配合K线形态</strong>：底背离加早晨之星、锤子线等见底K线形态，买入信号的确定性大大增强</li>
        <li><strong>多次底背离信号更强</strong>：价格两次创新低但量能两次背离，比一次背离的可靠性高得多</li>
      </ul>
    </div>

    <div class="callout-tip">
      <strong>底背离的建仓策略</strong>
      <p>底背离出现后，不要一次性满仓。建议<strong>分两三次建仓</strong>：第一次底背离时轻仓试探；如果再次出现底背离，加仓；等到底背离后放量反弹时，再加到目标仓位。这样可以降低抄底过早的风险。</p>
    </div>

    <ECharts :option="bottomDivergenceOption" zoom />
    <p class="chart-note">底背离：股价两次创新低（绿线标记），但成交量反而比前一次低点更高——说明有资金在低位接盘。价格还在跌但聪明钱已经进场，是底部信号。</p>

    <!-- 顶底背离对比 -->
    <h2 id="compare">顶背离 vs 底背离 一图看懂</h2>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th></th>
            <th>顶背离（逃顶信号）</th>
            <th>底背离（抄底信号）</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>出现位置</strong></td>
            <td>上涨趋势的末段、高位</td>
            <td>下跌趋势的末段、低位</td>
          </tr>
          <tr>
            <td><strong>价格走势</strong></td>
            <td>股价创新高</td>
            <td>股价创新低</td>
          </tr>
          <tr>
            <td><strong>成交量走势</strong></td>
            <td>成交量萎缩，低于前次高点时的量</td>
            <td>成交量缩小或温和放大，高于前次低点时的量</td>
          </tr>
          <tr>
            <td><strong>反映的本质</strong></td>
            <td>上涨缺乏资金推动，主力在撤退</td>
            <td>下跌缺乏抛压支撑，聪明资金在进场</td>
          </tr>
          <tr>
            <td><strong>操作策略</strong></td>
            <td>逐步减仓，保护利润</td>
            <td>逐步建仓，耐心等确认</td>
          </tr>
          <tr>
            <td><strong>最佳信号</strong></td>
            <td>二次顶背离 + 见顶K线 + MACD顶背离</td>
            <td>二次底背离 + 见底K线 + 放量反弹确认</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 背离的注意事项 -->
    <h2 id="caution">使用背离信号的注意事项</h2>

    <div class="tips-grid">
      <div class="tip-card">
        <h4>背离不是精确的买卖点</h4>
        <p>背离告诉你"方向要变了"，但不是精确的"哪天变"。背离出现后到真正的反转，可能需要几天甚至几周。不要一看到背离就立刻反向操作，要等确认信号。</p>
      </div>
      <div class="tip-card">
        <h4>大级别背离 > 小级别背离</h4>
        <p>日线级别的背离信号比30分钟线可靠，周线级别的背离比日线可靠。用大级别判断方向，用小级别找买卖点。</p>
      </div>
      <div class="tip-card">
        <h4>背离+背离=加强信号</h4>
        <p>当量价背离、MACD背离、KDJ背离等多个指标同时出现背离时，反转的概率大大增加。多指标共振是最可靠的交易信号。</p>
      </div>
      <div class="tip-card">
        <h4>极端行情下背离可能失效</h4>
        <p>在牛市疯涨或熊市崩盘的极端行情中，背离信号可能出现延迟。比如疯牛市中，顶背离后股价可能继续上涨较长时间。极端行情需要结合其他因素综合判断。</p>
      </div>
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

function genDates(count: number, endOffset = 0) {
  const d = new Date()
  d.setDate(d.getDate() - endOffset)
  const arr: string[] = []
  for (let i = count - 1; i >= 0; i--) {
    const dt = new Date(d)
    dt.setDate(dt.getDate() - i)
    arr.push(`${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`)
  }
  return arr
}

function makeDivergenceOption(
  dates: string[],
  ohlc: number[][],
  volumes: number[],
  priceMarkPoints: { coord: number[]; value: string }[],
  volMarkPoints: { coord: number[]; value: string }[],
) {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const gridColor = isDark.value ? '#1e293b' : '#e2e8f0'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    axisPointer: { link: [{ xAxisIndex: 'all' }], label: { backgroundColor: isDark.value ? '#334155' : '#cbd5e1' } },
    grid: [
      { left: '8%', right: '3%', top: '16%', height: '44%' },
      { left: '8%', right: '3%', top: '68%', height: '20%' },
    ],
    xAxis: [
      { type: 'category', data: dates, gridIndex: 0, axisLine: { lineStyle: { color: '#334155' } }, axisTick: { show: false }, axisLabel: { show: false }, splitLine: { show: false } },
      { type: 'category', data: dates, gridIndex: 1, axisLine: { lineStyle: { color: '#334155' } }, axisTick: { show: false }, axisLabel: { color: '#64748b', fontSize: 10, formatter: (v: string) => v.slice(5), interval: Math.max(1, Math.floor(dates.length / 8)) }, splitLine: { show: false } },
    ],
    yAxis: [
      { scale: true, gridIndex: 0, axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { color: gridColor } }, axisLabel: { color: '#64748b', fontSize: 11 } },
      { gridIndex: 1, axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { color: gridColor } }, axisLabel: { color: '#64748b', fontSize: 10, formatter: (v: number) => v >= 1e6 ? `${(v/1e6).toFixed(1)}M` : `${(v/1000).toFixed(0)}K` } },
    ],
    series: [
      {
        name: 'K线', type: 'candlestick', xAxisIndex: 0, yAxisIndex: 0, data: ohlc,
        itemStyle: { color: '#ef4444', color0: '#22c55e', borderColor: '#ef4444', borderColor0: '#22c55e' },
        markPoint: {
          symbol: 'pin',
          symbolSize: 38,
          label: { fontSize: 10, fontWeight: 'bold' },
          data: priceMarkPoints.map(p => ({
            coord: p.coord,
            value: p.value,
            itemStyle: { color: p.value.includes('顶') ? '#22c55e' : '#ef4444' },
          })),
        },
      },
      {
        name: '成交量', type: 'bar', xAxisIndex: 1, yAxisIndex: 1,
        data: volumes.map((v, i) => ({
          value: v,
          itemStyle: { color: ohlc[i][1] >= ohlc[i][0] ? 'rgba(239,68,68,0.55)' : 'rgba(34,197,94,0.55)' },
        })),
        markPoint: {
          symbol: 'pin',
          symbolSize: 38,
          label: { fontSize: 10, fontWeight: 'bold' },
          data: volMarkPoints.map(p => ({
            coord: p.coord,
            value: p.value,
            itemStyle: { color: '#f5b82e' },
          })),
        },
      },
    ],
  }
}

// ============ 顶背离数据 ============
const tdDates = genDates(80)
const tdData = (() => {
  const ohlc: number[][] = []; const vols: number[] = []
  let p = 20
  // 0-14 第一波上涨（放量）
  for (let i = 0; i < 15; i++) {
    const c = +(p + (Math.random() * 1.0 + 0.2) * (Math.random() > 0.15 ? 1 : -0.3)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.5).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(2_500_000 + i * 60_000 + Math.random() * 1_500_000))
    p = c
  }
  // 15-24 回调
  for (let i = 0; i < 10; i++) {
    const c = +(p - (Math.random() * 0.6 + 0.1)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.3).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(1_000_000 + Math.random() * 500_000))
    p = c
  }
  // 25-39 第二波上涨（量能第一波背离 — 价格更高但量更低）
  for (let i = 0; i < 15; i++) {
    const c = +(p + (Math.random() * 1.0 + 0.2) * (Math.random() > 0.15 ? 1 : -0.3)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.5).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(1_800_000 - i * 30_000 + Math.random() * 800_000))
    p = c
  }
  // 40-49 回调
  for (let i = 0; i < 10; i++) {
    const c = +(p - (Math.random() * 0.5 + 0.1)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.3).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(800_000 + Math.random() * 400_000))
    p = c
  }
  // 50-64 第三波上涨（量能第二次背离 — 价格再创新高但量更小）
  for (let i = 0; i < 15; i++) {
    const c = +(p + (Math.random() * 1.0 + 0.2) * (Math.random() > 0.2 ? 1 : -0.3)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.5).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(1_200_000 - i * 30_000 + Math.random() * 500_000))
    p = c
  }
  // 65-79 冲高回落
  for (let i = 0; i < 15; i++) {
    const c = +(p - (Math.random() * 1.2 + 0.2)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.4).toFixed(2), +(Math.min(p, c) - Math.random() * 0.4).toFixed(2)])
    vols.push(Math.floor(2_000_000 + Math.random() * 1_500_000))
    p = c
  }
  return { ohlc, vols }
})()

const topDivergenceOption = computed(() => makeDivergenceOption(
  tdDates, tdData.ohlc, tdData.vols,
  [
    { coord: [12, tdData.ohlc[12][3]], value: '顶1' },
    { coord: [37, tdData.ohlc[37][3]], value: '顶2↑' },
    { coord: [62, tdData.ohlc[62][3]], value: '顶3↑↑' },
  ],
  [
    { coord: [12, tdData.vols[12]], value: '量1' },
    { coord: [37, tdData.vols[37]], value: '量2↓' },
    { coord: [62, tdData.vols[62]], value: '量3↓↓' },
  ],
))

// ============ 底背离数据 ============
const bdDates = genDates(80)
const bdData = (() => {
  const ohlc: number[][] = []; const vols: number[] = []
  let p = 35
  // 0-19 下跌（放量恐慌）
  for (let i = 0; i < 20; i++) {
    const c = +(p - (Math.random() * 1.2 + 0.3)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.4).toFixed(2), +(Math.min(p, c) - Math.random() * 0.4).toFixed(2)])
    vols.push(Math.floor(2_500_000 + Math.random() * 2_000_000))
    p = c
  }
  // 20-29 小反弹
  for (let i = 0; i < 10; i++) {
    const c = +(p + (Math.random() * 0.5 + 0.1) * (Math.random() > 0.3 ? 1 : -1)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.3).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(1_200_000 + Math.random() * 600_000))
    p = c
  }
  // 30-49 继续下跌创新低（但量能缩小 — 第一次底背离）
  for (let i = 0; i < 20; i++) {
    const c = +(p - (Math.random() * 0.7 + 0.2)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.3).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(1_500_000 - i * 35_000 + Math.random() * 600_000))
    p = c
  }
  // 50-59 小反弹
  for (let i = 0; i < 10; i++) {
    const c = +(p + (Math.random() * 0.4) * (Math.random() > 0.4 ? 1 : -1)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.25).toFixed(2), +(Math.min(p, c) - Math.random() * 0.25).toFixed(2)])
    vols.push(Math.floor(800_000 + Math.random() * 400_000))
    p = c
  }
  // 60-69 再创新低（量能极度萎缩 — 第二次底背离）
  for (let i = 0; i < 10; i++) {
    const c = +(p - (Math.random() * 0.4 + 0.1)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.25).toFixed(2), +(Math.min(p, c) - Math.random() * 0.25).toFixed(2)])
    vols.push(Math.floor(500_000 + Math.random() * 350_000))
    p = c
  }
  // 70-79 放量反弹确认底部
  for (let i = 0; i < 10; i++) {
    const c = +(p + (Math.random() * 0.8 + 0.3) * (Math.random() > 0.2 ? 1 : -0.2)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.4).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(1_500_000 + i * 80_000 + Math.random() * 1_000_000))
    p = c
  }
  return { ohlc, vols }
})()

const bottomDivergenceOption = computed(() => makeDivergenceOption(
  bdDates, bdData.ohlc, bdData.vols,
  [
    { coord: [16, bdData.ohlc[16][4]], value: '底1' },
    { coord: [45, bdData.ohlc[45][4]], value: '底2↓' },
    { coord: [66, bdData.ohlc[66][4]], value: '底3↓↓' },
  ],
  [
    { coord: [16, bdData.vols[16]], value: '量1' },
    { coord: [45, bdData.vols[45]], value: '量2↓' },
    { coord: [66, bdData.vols[66]], value: '量3↓↓' },
  ],
))

const outlineData = [
  { id: 'title', title: '量价背离', level: 1 },
  { id: 'what-is-divergence', title: '什么是量价背离', level: 2 },
  { id: 'top-divergence', title: '顶背离——逃顶信号', level: 2 },
  { id: 'top-how', title: '顶背离的形成过程', level: 3 },
  { id: 'top-signal', title: '顶背离的识别要点', level: 3 },
  { id: 'bottom-divergence', title: '底背离——抄底信号', level: 2 },
  { id: 'bottom-how', title: '底背离的形成过程', level: 3 },
  { id: 'bottom-signal', title: '底背离的识别要点', level: 3 },
  { id: 'compare', title: '顶背离 vs 底背离', level: 2 },
  { id: 'caution', title: '注意事项', level: 2 },
]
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

.diverge-types {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin: 1.25rem 0;
}
@media (max-width: 640px) {
  .diverge-types { grid-template-columns: 1fr; }
}

.diverge-type {
  border-radius: 10px;
  padding: 1.5rem;
  border: 1px solid var(--vp-c-border);
}
.diverge-type.top {
  background: rgba(34, 197, 94, 0.04);
}
.diverge-type.bottom {
  background: rgba(239, 68, 68, 0.04);
}
.type-icon {
  font-size: 1.2rem;
  font-weight: 800;
  margin-bottom: 0.75rem;
  padding: 0.3rem 0.8rem;
  border-radius: 6px;
  display: inline-block;
  font-size: 0.95rem;
}
.diverge-type.top .type-icon {
  background: rgba(34, 197, 94, 0.15);
  color: #22c55e;
}
.diverge-type.bottom .type-icon {
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
}
.type-desc p {
  margin: 0 0 0.4rem;
  font-size: 0.9rem;
}

.process-box {
  margin: 1.5rem 0;
}
.process-step {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1rem 1.5rem;
}
.process-step.danger {
  border-color: rgba(239, 68, 68, 0.3);
  background: rgba(239, 68, 68, 0.05);
}
.process-step.good {
  border-color: rgba(34, 197, 94, 0.3);
  background: rgba(34, 197, 94, 0.05);
}
.step-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.process-step p { margin: 0.3rem 0 0; font-size: 0.9rem; }
.process-arrow {
  text-align: center;
  font-size: 1.2rem;
  color: var(--vp-c-text-3);
  padding: 0.2rem 0;
}

.char-box {
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
  margin: 1rem 0;
  border-left: 4px solid transparent;
}
.char-box.green-bg {
  background: rgba(34, 197, 94, 0.05);
  border-left-color: #22c55e;
}
.char-box.red-bg {
  background: rgba(239, 68, 68, 0.05);
  border-left-color: #ef4444;
}
.char-box ul {
  padding-left: 1.2rem;
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}
.char-box li { margin-bottom: 0.3rem; }

.table-wrap {
  overflow-x: auto;
  margin: 1rem 0;
}

.tips-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin: 1.25rem 0;
}
@media (max-width: 640px) {
  .tips-grid { grid-template-columns: 1fr; }
}
.tip-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
}
.tip-card h4 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.tip-card p {
  margin: 0;
  font-size: 0.88rem;
}

.chart-note {
  font-size: 0.85rem;
  color: var(--vp-c-text-3);
  text-align: center;
  margin-top: 0.3rem;
  font-style: italic;
}
</style>
