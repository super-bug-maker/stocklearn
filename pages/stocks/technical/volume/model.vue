<template>
  <div class="volume-model-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">核心量价模型 —— 四种经典的量价配合形态</h1>
    <p class="page-intro">
      所有的量价关系，最终都可以归纳为四种核心模型：<strong>放量上涨、缩量回调、放量下跌、缩量阴跌</strong>。这四种形态覆盖了市场中绝大部分的交易场景，掌握它们，就掌握了量价分析的骨架。
    </p>

    <!-- 放量上涨 -->
    <h2 id="volume-up-price-up">一、放量上涨 —— 主力在行动</h2>

    <p>放量上涨是投资者<strong>最想看到</strong>的量价组合，但不同位置的放量上涨，含义大不相同。</p>

    <h3 id="volume-up-low">低位放量上涨：主力建仓</h3>
    <p>股价在长期下跌后的低位区域，突然出现放量上涨。这说明有<strong>大资金在低位收集筹码</strong>，是一个积极的信号。主力在建仓时会尽量低调，但资金规模大，不可能完全隐藏行踪。</p>

    <div class="char-box green-bg">
      <h4>低位放量上涨的特征</h4>
      <ul>
        <li>股价从底部开始回升，成交量比前期地量阶段<strong>放大2-3倍以上</strong></li>
        <li>上涨节奏温和，不会连续暴涨，因为主力不希望引起太多关注</li>
        <li>回调时量能迅速萎缩，说明主力没有出货，只是在洗盘</li>
      </ul>
    </div>

    <div class="callout-tip">
      <strong>操作建议</strong>
      <p>低位放量上涨是较好的中线介入时机。可以在缩量回调时入场，不要等拉了很高再追。低位放量+温和上涨=主力在建仓，不是出货。</p>
    </div>

    <ECharts :option="model1Option" zoom />
    <p class="chart-note">图表展示了典型的低位放量上涨形态：前期地量横盘，随后量能持续放大、股价温和上升，回调缩量（洗盘），之后再次放量上攻。</p>

    <h3 id="volume-up-high">高位放量上涨：主力出货</h3>
    <p>股价已经涨了很多之后，在高位再次放量上攻。这往往是<strong>主力最后的拉高出货</strong>。成交量的放大不是因为新资金入场，而是主力把筹码倒给了追高的散户。</p>

    <div class="char-box red-bg">
      <h4>高位放量上涨的警惕信号</h4>
      <ul>
        <li>股价已经上涨了<strong>50%甚至翻倍</strong>，处于明显的相对高位</li>
        <li>单日成交量异常放大，可能是<strong>近几个月以来的天量</strong></li>
        <li>K线出现长上影线、十字星等见顶信号，说明上方抛压沉重</li>
        <li>虽然价格在涨，但盘中反复打开涨停或冲高回落</li>
      </ul>
    </div>

    <div class="callout-warning">
      <strong>操作建议</strong>
      <p>高位放量上涨要高度警惕！尤其是一根巨量阳线，往往是主力在对倒拉高出货。此时应该<strong>减仓而非加仓</strong>。宁可少赚，不要站岗。</p>
    </div>

    <!-- 缩量回调 -->
    <h2 id="shrink-back">二、缩量回调 —— 洗盘而非出货</h2>

    <p>上涨途中的缩量回调，是投资者<strong>最容易被洗出去</strong>的场景。很多人看到阴线就害怕，看到股价跌了就割肉，结果一割就涨。判断是洗盘还是出货，关键看量。</p>

    <div class="compare-grid">
      <div class="compare-card good">
        <h4>缩量回调 = 洗盘（健康）</h4>
        <p>股价小幅回落，但<strong>成交量迅速缩小</strong>。这说明主力并没有大规模卖出，只是在用少量筹码打压股价、清洗跟风盘。浮筹洗掉后，拉升更轻松。</p>
        <ul>
          <li>回调幅度不大，通常在10%以内</li>
          <li>成交量明显萎缩，甚至回到地量水平</li>
          <li>不跌破关键支撑位（如20日均线）</li>
          <li>回调几天后重新放量上涨</li>
        </ul>
      </div>
      <div class="compare-card bad">
        <h4>放量回调 = 出货（危险）</h4>
        <p>股价下跌时<strong>成交量反而放大</strong>，说明有大量资金在卖出。这不是洗盘，是主力在跑路。散户看到放量下跌，应该果断离场。</p>
        <ul>
          <li>跌幅较大，可能超过15%</li>
          <li>成交量持续放大，说明抛压不断</li>
          <li>跌破关键均线支撑</li>
          <li>反弹无量，说明没有资金愿意接盘</li>
        </ul>
      </div>
    </div>

    <div class="callout-tip">
      <strong>快速判断洗盘还是出货</strong>
      <p>记住八个字：<strong>缩量回调大胆拿，放量下跌赶紧跑</strong>。缩量说明大资金没走，放量说明大资金在撤。这个简单的判断标准，能帮你在绝大多数情况下做出正确决策。</p>
    </div>

    <ECharts :option="model2Option" zoom />
    <p class="chart-note">上图对比了两种回调：左侧<span style="color:#ef4444;font-weight:bold">缩量回调</span>——阴线实体小、量柱迅速萎缩，之后再次放量上攻；右侧<span style="color:#22c55e;font-weight:bold">放量回调</span>——阴线实体大、量柱放大，之后继续下行。关键是看量。</p>

    <!-- 放量下跌 -->
    <h2 id="volume-down-price-down">三、放量下跌 —— 最危险的信号</h2>

    <p>放量下跌是量价分析中<strong>最需要警惕</strong>的信号。它意味着市场情绪出现了恐慌，大量资金在不计成本地出逃。</p>

    <div class="char-box red-bg">
      <h4>放量下跌的三种典型场景</h4>
    </div>

    <div class="scene-list">
      <div class="scene-item">
        <h4>场景一：高位放量下跌</h4>
        <p><strong>主力出货完毕后的崩盘</strong>。股价在高位横盘一段时间后突然放量跌破平台，说明主力已经出了大部分筹码，剩下的也用大单砸盘出清。这是最危险的情况，跌幅往往很大。</p>
        <p class="action">应对：第一时间离场，不要有任何幻想</p>
      </div>
      <div class="scene-item">
        <h4>场景二：利空消息引发的放量下跌</h4>
        <p>公司突发利空（业绩暴雷、监管处罚等），持有者集体出逃。这种情况<strong>不要抄底</strong>，因为利空需要时间消化，底部不是一天形成的。</p>
        <p class="action">应对：等缩量企稳后再考虑是否介入</p>
      </div>
      <div class="scene-item">
        <h4>场景三：底部区域的放量下跌（恐慌盘）</h4>
        <p>股价已经跌了很多，在底部区域突然放量急跌。这往往是<strong>最后的恐慌盘出清</strong>——扛不住的散户终于割肉了。恐慌盘出清后，往往就是底部。</p>
        <p class="action">应对：不要急于抄底，等放量后的缩量确认</p>
      </div>
    </div>

    <ECharts :option="model3Option" zoom />
    <p class="chart-note">高位放量下跌：股价从高位平台放量跌破，绿色量柱急剧放大——这是主力砸盘出货的典型特征。此时应果断离场，不要存有任何幻想。</p>

    <!-- 缩量阴跌 -->
    <h2 id="shrink-fall">四、缩量阴跌 —— 最磨人的下跌</h2>

    <p>缩量阴跌是让投资者<strong>最痛苦也最容易麻痹</strong>的走势。它不像放量暴跌那样吓人，但杀伤力一点不小。</p>

    <h3>缩量阴跌的特征</h3>
    <ul>
      <li>股价每天跌一点，跌幅不大（1%-3%），但<strong>天天都在跌</strong></li>
      <li>成交量持续萎缩，市场毫无生气，没有资金愿意进场</li>
      <li>就像"温水煮青蛙"，等你发现的时候已经深套</li>
      <li>均线系统空头排列，股价被均线压着往下走</li>
    </ul>

    <div class="callout-warning">
      <strong>缩量阴跌之所以可怕</strong>
      <p>放量暴跌至少说明还有人关注、有分歧；缩量阴跌说明<strong>市场已经对这只股票失去了兴趣</strong>，没有人愿意进场接盘。这种情况下，股价可以跌很久很久。所以缩量阴跌的股票，不要轻易抄底，因为你不知道底在哪里。</p>
    </div>

    <h3>如何判断缩量阴跌即将结束？</h3>
    <p>缩量阴跌的结束信号是：经过长期阴跌缩量后，某一天突然<strong>放量</strong>——无论是放量上涨还是放量下跌，都说明有资金重新关注了这只股票。如果是放量上涨，可能是反转信号；如果是放量下跌，则是最后一跌，之后往往见底。</p>

    <ECharts :option="model4Option" zoom />
    <p class="chart-note">缩量阴跌：股价沿着均线缓慢下滑，每天跌幅不大但持续不断。成交量极度萎缩（观察下方量柱越来越矮），说明市场无人问津。这种走势不要轻易抄底——等到出现放量信号再行动。</p>

    <!-- 四大模型对比总结 -->
    <h2 id="compare">四大量价模型速查表</h2>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>模型</th>
            <th>低位含义</th>
            <th>高位含义</th>
            <th>操作方向</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>放量上涨</strong></td>
            <td><span class="text-red">主力建仓，机会来了</span></td>
            <td><span class="text-green">主力出货，风险临近</span></td>
            <td>低位买，高位卖</td>
          </tr>
          <tr>
            <td><strong>缩量回调</strong></td>
            <td>洗盘吸筹，继续看好</td>
            <td><span class="text-green">主力撤退中，注意风险</span></td>
            <td>低位拿住，高位减仓</td>
          </tr>
          <tr>
            <td><strong>放量下跌</strong></td>
            <td>恐慌出清，关注见底</td>
            <td><span class="text-green">崩盘出货，立即离场</span></td>
            <td>低位等确认，高位马上跑</td>
          </tr>
          <tr>
            <td><strong>缩量阴跌</strong></td>
            <td><span class="text-green">底部磨人，耐心等待</span></td>
            <td><span class="text-green">无人问津，不要抄底</span></td>
            <td>等放量信号再行动</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="table-note">* "低位"和"高位"是相对的，需要结合个股的历史走势和大盘环境综合判断。</p>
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

// ---- 辅助函数：生成日期序列 ----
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

// ---- 通用组合图配置生成器 ----
function makeComboOption(dates: string[], ohlc: number[][], volumes: number[], marks?: { name: string; xAxis: string; color?: string }[]) {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const gridColor = isDark.value ? '#1e293b' : '#e2e8f0'

  const volData = volumes.map((v, i) => ({
    value: v,
    itemStyle: { color: ohlc[i][1] >= ohlc[i][0] ? 'rgba(239,68,68,0.55)' : 'rgba(34,197,94,0.55)' },
  }))

  const option: any = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    axisPointer: { link: [{ xAxisIndex: 'all' }], label: { backgroundColor: isDark.value ? '#334155' : '#cbd5e1' } },
    grid: [
      { left: '8%', right: '3%', top: '14%', height: '44%' },
      { left: '8%', right: '3%', top: '66%', height: '22%' },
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
      },
      { name: '成交量', type: 'bar', xAxisIndex: 1, yAxisIndex: 1, data: volData },
    ],
  }

  if (marks && marks.length > 0) {
    option.series[0].markLine = {
      silent: true,
      symbol: 'none',
      label: { color: '#f5b82e', fontSize: 10.5, fontWeight: 'bold', formatter: (p: any) => p.name },
      data: marks.map(m => ({
        name: m.name,
        xAxis: m.xAxis,
        lineStyle: m.color ? { color: m.color, type: 'dashed' } : { color: '#f5b82e' },
      })),
    }
  }

  return option
}

// ============ 模型1：低位放量上涨 ============
const m1Dates = genDates(70)
const m1Data = (() => {
  const ohlc: number[][] = []; const vols: number[] = []
  let p = 15
  // 0-19 地量横盘
  for (let i = 0; i < 20; i++) {
    const c = +(p + (Math.random() - 0.5) * 0.4).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.3).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(400_000 + Math.random() * 300_000))
    p = c
  }
  // 20-44 放量上涨
  for (let i = 0; i < 25; i++) {
    const c = +(p + (Math.random() * 0.9 + 0.2) * (Math.random() > 0.15 ? 1 : -0.5)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.5).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(1_500_000 + i * 80_000 + Math.random() * 1_200_000))
    p = c
  }
  // 45-54 缩量回调（洗盘）
  for (let i = 0; i < 10; i++) {
    const c = +(p - (Math.random() * 0.5 + 0.1)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.3).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(600_000 + Math.random() * 400_000))
    p = c
  }
  // 55-69 再次放量上攻
  for (let i = 0; i < 15; i++) {
    const c = +(p + (Math.random() * 1.0 + 0.3) * (Math.random() > 0.12 ? 1 : -0.3)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.5).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(2_000_000 + i * 70_000 + Math.random() * 1_500_000))
    p = c
  }
  return { ohlc, vols }
})()

const model1Option = computed(() => makeComboOption(m1Dates, m1Data.ohlc, m1Data.vols, [
  { name: '地量横盘', xAxis: m1Dates[8], color: '#94a3b8' },
  { name: '放量建仓', xAxis: m1Dates[32], color: '#ef4444' },
  { name: '缩量洗盘', xAxis: m1Dates[49], color: '#94a3b8' },
  { name: '再次放量', xAxis: m1Dates[62], color: '#ef4444' },
]))

// ============ 模型2：缩量回调 vs 放量回调 ============
const m2Dates = genDates(75)
const m2Data = (() => {
  const ohlc: number[][] = []; const vols: number[] = []
  let p = 25
  // 0-24 上涨
  for (let i = 0; i < 25; i++) {
    const c = +(p + (Math.random() * 0.7 + 0.2) * (Math.random() > 0.2 ? 1 : -0.3)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.4).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(1_800_000 + Math.random() * 1_500_000))
    p = c
  }
  // 25-34 缩量回调（洗盘）
  for (let i = 0; i < 10; i++) {
    const c = +(p - (Math.random() * 0.4 + 0.1)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.25).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(800_000 - i * 40_000 + Math.random() * 300_000))
    p = c
  }
  // 35-49 再次上涨
  for (let i = 0; i < 15; i++) {
    const c = +(p + (Math.random() * 0.8 + 0.2) * (Math.random() > 0.2 ? 1 : -0.3)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.4).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(1_600_000 + Math.random() * 1_400_000))
    p = c
  }
  // 50-59 放量回调（出货）
  for (let i = 0; i < 10; i++) {
    const c = +(p - (Math.random() * 1.0 + 0.3)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.4).toFixed(2), +(Math.min(p, c) - Math.random() * 0.5).toFixed(2)])
    vols.push(Math.floor(2_500_000 + i * 50_000 + Math.random() * 1_500_000))
    p = c
  }
  // 60-74 继续下跌
  for (let i = 0; i < 15; i++) {
    const c = +(p - (Math.random() * 0.6 + 0.1)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.3).toFixed(2), +(Math.min(p, c) - Math.random() * 0.4).toFixed(2)])
    vols.push(Math.floor(1_500_000 + Math.random() * 1_200_000))
    p = c
  }
  return { ohlc, vols }
})()

const model2Option = computed(() => makeComboOption(m2Dates, m2Data.ohlc, m2Data.vols, [
  { name: '缩量回调(洗盘)', xAxis: m2Dates[29], color: '#ef4444' },
  { name: '放量回调(出货)', xAxis: m2Dates[54], color: '#22c55e' },
]))

// ============ 模型3：放量下跌 ============
const m3Dates = genDates(60)
const m3Data = (() => {
  const ohlc: number[][] = []; const vols: number[] = []
  let p = 40
  // 0-19 高位横盘
  for (let i = 0; i < 20; i++) {
    const c = +(p + (Math.random() - 0.5) * 0.6).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.5).toFixed(2), +(Math.min(p, c) - Math.random() * 0.5).toFixed(2)])
    vols.push(Math.floor(1_200_000 + Math.random() * 800_000))
    p = c
  }
  // 20-34 放量暴跌
  for (let i = 0; i < 15; i++) {
    const c = +(p - (Math.random() * 2.5 + 0.8)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.6).toFixed(2), +(Math.min(p, c) - Math.random() * 0.5).toFixed(2)])
    vols.push(Math.floor(3_500_000 + Math.random() * 3_000_000))
    p = c
  }
  // 35-44 反弹缩量
  for (let i = 0; i < 10; i++) {
    const c = +(p + (Math.random() * 0.5) * (Math.random() > 0.4 ? 1 : -1)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.3).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(600_000 + Math.random() * 400_000))
    p = c
  }
  // 45-59 继续阴跌
  for (let i = 0; i < 15; i++) {
    const c = +(p - (Math.random() * 0.6 + 0.1)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.3).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(500_000 + Math.random() * 400_000))
    p = c
  }
  return { ohlc, vols }
})()

const model3Option = computed(() => makeComboOption(m3Dates, m3Data.ohlc, m3Data.vols, [
  { name: '高位横盘', xAxis: m3Dates[8], color: '#94a3b8' },
  { name: '放量暴跌', xAxis: m3Dates[27], color: '#22c55e' },
]))

// ============ 模型4：缩量阴跌 ============
const m4Dates = genDates(65)
const m4Data = (() => {
  const ohlc: number[][] = []; const vols: number[] = []
  let p = 35
  for (let i = 0; i < 65; i++) {
    const c = +(p - (Math.random() * 0.5 + 0.05)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.25).toFixed(2), +(Math.min(p, c) - Math.random() * 0.2).toFixed(2)])
    vols.push(Math.floor(900_000 - i * 11_000 + Math.random() * 200_000))
    p = c
  }
  return { ohlc, vols }
})()

const model4Option = computed(() => makeComboOption(m4Dates, m4Data.ohlc, m4Data.vols, [
  { name: '量能持续萎缩', xAxis: m4Dates[50], color: '#94a3b8' },
]))

const outlineData = [
  { id: 'title', title: '核心量价模型', level: 1 },
  { id: 'volume-up-price-up', title: '放量上涨——主力在行动', level: 2 },
  { id: 'volume-up-low', title: '低位放量上涨：建仓', level: 3 },
  { id: 'volume-up-high', title: '高位放量上涨：出货', level: 3 },
  { id: 'shrink-back', title: '缩量回调——洗盘而非出货', level: 2 },
  { id: 'volume-down-price-down', title: '放量下跌——最危险的信号', level: 2 },
  { id: 'shrink-fall', title: '缩量阴跌——最磨人的下跌', level: 2 },
  { id: 'compare', title: '四大模型速查表', level: 2 },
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

ul {
  padding-left: 1.2rem;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}
li { margin-bottom: 0.3rem; }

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
.char-box h4 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
  font-weight: 700;
}
.char-box ul { font-size: 0.9rem; }

.compare-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin: 1.25rem 0;
}
@media (max-width: 640px) {
  .compare-grid { grid-template-columns: 1fr; }
}

.compare-card {
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
  border: 1px solid var(--vp-c-border);
}
.compare-card.good {
  background: rgba(239, 68, 68, 0.04);
}
.compare-card.bad {
  background: rgba(34, 197, 94, 0.04);
}
.compare-card h4 {
  margin: 0 0 0.6rem;
  font-size: 1rem;
  font-weight: 700;
}
.compare-card p { margin: 0 0 0.5rem; font-size: 0.9rem; }
.compare-card ul { font-size: 0.85rem; }

.scene-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1rem 0;
}
.scene-item {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
}
.scene-item h4 {
  margin: 0 0 0.4rem;
  font-size: 1rem;
  font-weight: 700;
}
.scene-item p { margin: 0 0 0.3rem; font-size: 0.9rem; }
.action {
  color: var(--vp-c-brand-1) !important;
  font-weight: 600 !important;
}

.table-wrap {
  overflow-x: auto;
  margin: 1rem 0;
}
.table-note {
  font-size: 0.85rem;
  color: var(--vp-c-text-3);
  font-style: italic;
}

.text-red { color: #ef4444; font-weight: 600; }
.text-green { color: #22c55e; font-weight: 600; }

.chart-note {
  font-size: 0.85rem;
  color: var(--vp-c-text-3);
  text-align: center;
  margin-top: 0.3rem;
  font-style: italic;
}
</style>
