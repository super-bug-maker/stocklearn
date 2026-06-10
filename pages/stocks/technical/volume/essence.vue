<template>
  <div class="volume-essence-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">成交量本质 —— 资金的真实进出</h1>
    <p class="page-intro">
      很多新手看成交量只会看"柱子高不高"，但真正重要的是理解<strong>每一根量柱背后是谁在买、谁在卖，以及他们为什么要交易</strong>。看懂成交量的本质，就是看懂市场中人与人之间的资金博弈。
    </p>

    <!-- 成交量是什么 -->
    <h2 id="what-is-volume">成交量到底是什么？</h2>

    <p>成交量的定义很简单：<strong>一段时间内买卖双方达成交易的股票数量</strong>。但这个简单的定义背后，隐藏着非常重要的信息。</p>

    <div class="key-point">
      <h4>成交量的核心认知</h4>
      <p>每一笔成交，都同时有<strong>买方和卖方</strong>。有人买100股，就一定有人卖100股。成交量大，说明买卖双方都很积极——买方愿意出高价，卖方愿意出手中的筹码。成交量小，说明买卖双方都不积极——要么买的人觉得贵，要么卖的人舍不得。</p>
    </div>

    <!-- 放量与缩量的本质 -->
    <h2 id="high-low-volume">放量与缩量的本质区别</h2>

    <h3 id="high-volume">放量 —— 市场分歧加大</h3>

    <p><strong>放量 = 市场出现了分歧</strong>。买方觉得还能涨，拼命买；卖方觉得够了要跑了，拼命卖。双方互道一声"傻X"，然后擦肩而过。分歧越大，成交量越大。</p>

    <div class="scenario-grid">
      <div class="scenario-card up">
        <h4>上涨中放量</h4>
        <p>买方力量大于卖方，虽然有大量卖盘，但买盘更猛，价格被推高。这是<strong>健康的上涨</strong>，说明不断有新资金接力进场。</p>
        <p class="verdict">上涨放量 = 上涨有底气</p>
      </div>
      <div class="scenario-card down">
        <h4>下跌中放量</h4>
        <p>卖方力量大于买方，虽然有资金抄底，但抛盘更猛烈，价格持续走低。这是<strong>恐慌性出逃</strong>，说明市场情绪崩溃。</p>
        <p class="verdict">下跌放量 = 恐慌未结束</p>
      </div>
    </div>

    <h3 id="low-volume">缩量 —— 市场分歧减小</h3>

    <p><strong>缩量 = 市场达成了共识</strong>。大家都觉得还要涨（没人卖），或者大家都觉得还要跌（没人买）。缩量的方向往往就是趋势延续的方向。</p>

    <div class="scenario-grid">
      <div class="scenario-card up">
        <h4>上涨中缩量</h4>
        <p>持股的人惜售（不卖），想买的人买不到。价格继续涨但换手很小。这种情况要小心——一旦有人开始卖，买盘可能接不住。</p>
        <p class="verdict">上涨缩量 = 动力不足，警惕</p>
      </div>
      <div class="scenario-card down">
        <h4>下跌中缩量</h4>
        <p>没多少人愿意进场抄底，但同时抛压也在减轻。这是<strong>空方力竭</strong>的信号，说明最恐慌的阶段已经过去，底部可能不远了。</p>
        <p class="verdict">下跌缩量 = 空方衰竭，关注</p>
      </div>
    </div>

    <ECharts :option="volumeNatureOption" zoom />

    <div class="callout-tip">
      <strong>图表解读</strong>
      <p>上图中可以清晰看到<span style="color:#ef4444;font-weight:bold">放量区</span>和<span style="color:#f5b82e;font-weight:bold">缩量区</span>的对比。放量上涨阶段，量柱高大密集，K线实体饱满——说明资金积极接力。缩量回调阶段，量柱迅速萎缩——说明主力并未出货。放量下跌时，绿色量柱突然放大，这是恐慌抛售的信号。</p>
    </div>

    <!-- 谁在买 谁在卖 -->
    <h2 id="who-trades">谁在买、谁在卖？—— 看穿买卖双方的身份</h2>

    <p>成交量的背后是不同身份的交易者。理解他们各自的行为特征，才能真正看懂量能背后的含义。</p>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width: 120px;">交易者类型</th>
            <th>买入特征</th>
            <th>卖出特征</th>
            <th>量能表现</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>主力/机构</strong></td>
            <td>分批、隐蔽、低位吸筹，不想让人发现</td>
            <td>分批、高位出货，边拉边卖</td>
            <td>买入时量温和放大但不突兀；卖出时量能分散</td>
          </tr>
          <tr>
            <td><strong>游资/热钱</strong></td>
            <td>快进快出，追涨停，不计成本</td>
            <td>拉高出货，一天内完成进出</td>
            <td>短时间爆量，量柱突兀</td>
          </tr>
          <tr>
            <td><strong>散户</strong></td>
            <td>追涨杀跌，涨了才买</td>
            <td>恐慌割肉，跌了才卖</td>
            <td>往往在顶部放量时买入、底部放量时割肉</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="callout-warning">
      <strong>散户最容易犯的错</strong>
      <p>在放量上涨的高位冲进去（以为还有大涨），在放量下跌的低位割肉（以为还要大跌）。结果正好是<strong>高位接盘、低位割肉</strong>。要克服这个毛病，就要学会在成交量中识别谁是主导力量。</p>
    </div>

    <!-- 换手率的含义 -->
    <h2 id="turnover">换手率 —— 成交量的"含金量"指标</h2>

    <p>光看成交量的大小还不够，因为每只股票的流通股本不同。大蓝筹一天成交10亿可能很平常，小盘股一天成交1亿就是天量。所以更科学的指标是<strong>换手率</strong>：</p>

    <div class="formula-box">
      <p><strong>换手率 = 当日成交量 ÷ 流通股本 × 100%</strong></p>
    </div>

    <p>换手率告诉你：<strong>这只股票今天有百分之多少的筹码换了主人</strong>。</p>

    <div class="turnover-guide">
      <div class="turnover-item low">
        <span class="range">&lt; 2%</span>
        <span class="desc">交易冷清，市场关注度低，资金不活跃</span>
      </div>
      <div class="turnover-item normal">
        <span class="range">2% - 5%</span>
        <span class="desc">正常交易水平，没有异常资金进出</span>
      </div>
      <div class="turnover-item active">
        <span class="range">5% - 10%</span>
        <span class="desc">交易活跃，有资金明显介入，值得重点关注</span>
      </div>
      <div class="turnover-item high">
        <span class="range">10% - 20%</span>
        <span class="desc">高度活跃，主力资金大举进出，可能处于拉升或出货阶段</span>
      </div>
      <div class="turnover-item extreme">
        <span class="range">&gt; 20%</span>
        <span class="desc">极度活跃，筹码充分换手，往往是变盘前兆</span>
      </div>
    </div>

    <!-- 小结 -->
    <h2 id="summary">小结：三句话理解成交量本质</h2>

    <div class="summary-grid">
      <div class="summary-item">
        <span class="num">01</span>
        <p><strong>成交量 = 分歧程度</strong>。放量说明市场有分歧，缩量说明市场一致。分歧中孕育机会，一致中延续趋势。</p>
      </div>
      <div class="summary-item">
        <span class="num">02</span>
        <p><strong>看量不看绝对值，看相对变化</strong>。和昨天比、和上周比、和上个月比，量的变化方向比量的绝对大小更重要。</p>
      </div>
      <div class="summary-item">
        <span class="num">03</span>
        <p><strong>结合位置看量</strong>。低位放量是机会，高位放量是风险。同样的量，在不同位置含义完全不同。</p>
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

// ---- 成交量本质图表：展示放量上涨 / 缩量回调 / 放量下跌 / 缩量止跌四个阶段 ----
const volDates = (() => {
  const d = new Date()
  const arr: string[] = []
  for (let i = 89; i >= 0; i--) {
    const dt = new Date(d)
    dt.setDate(dt.getDate() - i)
    arr.push(`${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`)
  }
  return arr
})()

const volNatureData = (() => {
  const ohlc: number[][] = []
  const volumes: number[] = []
  let price = 30

  // 阶段A（0-24）：放量上涨 — 量柱高大，阳线饱满
  for (let i = 0; i < 25; i++) {
    const up = Math.random() > 0.18
    const change = (Math.random() * 1.2 + 0.3) * (up ? 1 : -0.4)
    const open = price; const close = +(open + change).toFixed(2)
    ohlc.push([open, close, +(Math.max(open, close) + Math.random() * 0.5).toFixed(2), +(Math.min(open, close) - Math.random() * 0.3).toFixed(2)])
    volumes.push(Math.floor(3_000_000 + Math.random() * 2_500_000))
    price = close
  }
  // 阶段B（25-44）：缩量回调 — 量柱迅速降低，阴线为主但跌幅小
  for (let i = 0; i < 20; i++) {
    const down = Math.random() > 0.25
    const change = (Math.random() * 0.6 + 0.15) * (down ? -1 : 0.3)
    const open = price; const close = +(open + change).toFixed(2)
    ohlc.push([open, close, +(Math.max(open, close) + Math.random() * 0.35).toFixed(2), +(Math.min(open, close) - Math.random() * 0.4).toFixed(2)])
    volumes.push(Math.floor(1_200_000 - i * 35_000 + Math.random() * 500_000))
    price = close
  }
  // 阶段C（45-64）：再次放量上涨
  for (let i = 0; i < 20; i++) {
    const up = Math.random() > 0.2
    const change = (Math.random() * 1.1 + 0.25) * (up ? 1 : -0.4)
    const open = price; const close = +(open + change).toFixed(2)
    ohlc.push([open, close, +(Math.max(open, close) + Math.random() * 0.5).toFixed(2), +(Math.min(open, close) - Math.random() * 0.3).toFixed(2)])
    volumes.push(Math.floor(2_800_000 + Math.random() * 2_200_000))
    price = close
  }
  // 阶段D（65-89）：放量下跌 → 缩量止跌
  for (let i = 0; i < 25; i++) {
    const down = i < 12 ? Math.random() > 0.1 : Math.random() > 0.5
    const change = (Math.random() * (i < 12 ? 1.5 : 0.4) + 0.2) * (down ? -1 : 0.3)
    const open = price; const close = +(open + change).toFixed(2)
    ohlc.push([open, close, +(Math.max(open, close) + Math.random() * 0.6).toFixed(2), +(Math.min(open, close) - Math.random() * 0.4).toFixed(2)])
    volumes.push(Math.floor((i < 12 ? 3_500_000 - i * 80_000 : 600_000 + i * 10_000) + Math.random() * 600_000))
    price = close
  }
  return { ohlc, volumes }
})()

const volumeNatureOption = computed(() => {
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
      { left: '8%', right: '3%', top: '14%', height: '44%' },
      { left: '8%', right: '3%', top: '66%', height: '22%' },
    ],
    xAxis: [
      { type: 'category', data: volDates, gridIndex: 0, axisLine: { lineStyle: { color: '#334155' } }, axisTick: { show: false }, axisLabel: { show: false }, splitLine: { show: false } },
      { type: 'category', data: volDates, gridIndex: 1, axisLine: { lineStyle: { color: '#334155' } }, axisTick: { show: false }, axisLabel: { color: '#64748b', fontSize: 10, formatter: (v: string) => v.slice(5), interval: 9 }, splitLine: { show: false } },
    ],
    yAxis: [
      { scale: true, gridIndex: 0, axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { color: gridColor } }, axisLabel: { color: '#64748b', fontSize: 11 } },
      { gridIndex: 1, axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { color: gridColor } }, axisLabel: { color: '#64748b', fontSize: 10, formatter: (v: number) => v >= 1e6 ? `${(v/1e6).toFixed(1)}M` : `${(v/1000).toFixed(0)}K` } },
    ],
    series: [
      {
        name: 'K线', type: 'candlestick', xAxisIndex: 0, yAxisIndex: 0, data: volNatureData.ohlc,
        itemStyle: { color: '#ef4444', color0: '#22c55e', borderColor: '#ef4444', borderColor0: '#22c55e' },
        markArea: {
          silent: true,
          data: [
            [{ xAxis: volDates[0], itemStyle: { color: 'rgba(239,68,68,0.05)' } }, { xAxis: volDates[24] }],
            [{ xAxis: volDates[25], itemStyle: { color: 'rgba(100,150,200,0.04)' } }, { xAxis: volDates[44] }],
            [{ xAxis: volDates[45], itemStyle: { color: 'rgba(239,68,68,0.05)' } }, { xAxis: volDates[64] }],
            [{ xAxis: volDates[65], itemStyle: { color: 'rgba(34,197,94,0.05)' } }, { xAxis: volDates[76] }],
            [{ xAxis: volDates[77], itemStyle: { color: 'rgba(245,184,46,0.05)' } }, { xAxis: volDates[89] }],
          ],
          label: { show: true, position: 'insideTop', color: isDark.value ? '#94a3b8' : '#64748b', fontSize: 10.5 },
        },
        markLine: {
          silent: true,
          symbol: 'none',
          label: { color: '#f5b82e', fontSize: 10.5, fontWeight: 'bold', formatter: (p: any) => p.name },
          data: [
            { name: '放量上涨', xAxis: volDates[12] },
            { name: '缩量回调', xAxis: volDates[35], lineStyle: { color: '#94a3b8', type: 'dashed' } },
            { name: '再放量', xAxis: volDates[55] },
            { name: '放量下跌', xAxis: volDates[70], lineStyle: { color: '#22c55e' } },
            { name: '缩量止跌', xAxis: volDates[84], lineStyle: { color: '#f5b82e' } },
          ],
        },
      },
      {
        name: '成交量', type: 'bar', xAxisIndex: 1, yAxisIndex: 1,
        data: volNatureData.volumes.map((v, i) => {
          const item = volNatureData.ohlc[i]
          return { value: v, itemStyle: { color: (item?.[1] || 0) >= (item?.[0] || 0) ? 'rgba(239,68,68,0.55)' : 'rgba(34,197,94,0.55)' } }
        }),
      },
    ],
  }
})

const outlineData = [
  { id: 'title', title: '成交量本质', level: 1 },
  { id: 'what-is-volume', title: '成交量到底是什么', level: 2 },
  { id: 'high-low-volume', title: '放量与缩量的本质区别', level: 2 },
  { id: 'high-volume', title: '放量——市场分歧加大', level: 3 },
  { id: 'low-volume', title: '缩量——市场分歧减小', level: 3 },
  { id: 'who-trades', title: '谁在买、谁在卖', level: 2 },
  { id: 'turnover', title: '换手率', level: 2 },
  { id: 'summary', title: '小结', level: 2 },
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

.key-point {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
  margin: 1.25rem 0;
}
.key-point h4 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
  color: var(--vp-c-brand-1);
}
.key-point p { margin: 0; }

.scenario-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin: 1rem 0;
}
@media (max-width: 640px) {
  .scenario-grid { grid-template-columns: 1fr; }
}

.scenario-card {
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
  border-left: 4px solid transparent;
}
.scenario-card.up {
  background: rgba(239, 68, 68, 0.05);
  border-left-color: #ef4444;
}
.scenario-card.down {
  background: rgba(34, 197, 94, 0.05);
  border-left-color: #22c55e;
}
.scenario-card h4 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
  font-weight: 700;
}
.scenario-card p { margin: 0 0 0.4rem; font-size: 0.9rem; }
.verdict {
  font-weight: 700;
  color: var(--vp-c-brand-1) !important;
  margin-top: 0.5rem !important;
}

.table-wrap {
  overflow-x: auto;
  margin: 1rem 0;
}

.formula-box {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  padding: 1rem 1.5rem;
  text-align: center;
  margin: 1rem 0;
}
.formula-box p { margin: 0; }

.turnover-guide {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin: 1rem 0;
}
.turnover-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.7rem 1rem;
  border-radius: 8px;
  font-size: 0.9rem;
}
.turnover-item.low { background: rgba(100, 100, 100, 0.08); }
.turnover-item.normal { background: rgba(100, 150, 255, 0.08); }
.turnover-item.active { background: rgba(245, 184, 46, 0.08); }
.turnover-item.high { background: rgba(239, 68, 68, 0.06); }
.turnover-item.extreme { background: rgba(239, 68, 68, 0.12); }
.range {
  font-weight: 700;
  min-width: 70px;
  color: var(--vp-c-text-1);
}
.desc { color: var(--vp-c-text-2); }

.summary-grid {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1.25rem 0;
}
.summary-item {
  display: flex;
  gap: 1rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
  align-items: flex-start;
}
.summary-item .num {
  flex-shrink: 0;
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--vp-c-brand-1);
  opacity: 0.5;
  line-height: 1;
}
.summary-item p { margin: 0; font-size: 0.9rem; }
</style>
