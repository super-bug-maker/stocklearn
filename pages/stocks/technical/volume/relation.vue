<template>
  <div class="volume-relation-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">量价关系 —— 股市唯一不会骗人的核心指标</h1>
    <p class="page-intro">
      在股市中，<strong>价格可以造假，但成交量骗不了人</strong>。每一分钱的成交都是真金白银的买卖，成交量是唯一无法伪造的市场信号。理解量价关系，就是看清市场背后资金的真实意图。
    </p>

    <ECharts :option="relationChartOption" zoom />

    <div class="callout-tip">
      <strong>图表解读</strong>
      <p>上图是 K 线+成交量的组合图。观察K线和下方量柱的对应关系：<span style="color:#ef4444;font-weight:bold">红色K线（上涨）</span>往往对应较高的量柱（资金积极买入），<span style="color:#22c55e;font-weight:bold">绿色K线（下跌）</span>对应较低的量柱（抛售意愿不强）。当价格创新高但量柱反而降低时，就是危险的<strong>量价背离</strong>信号。</p>
    </div>

    <!-- 为什么成交量不会骗人 -->
    <h2 id="why-real">为什么说成交量是唯一不会骗人的指标？</h2>

    <p>先看一个简单的道理：</p>

    <div class="card-grid">
      <div class="info-card">
        <h4>价格可以"画"出来</h4>
        <p>主力资金可以用少量资金在尾盘拉升股价，做出漂亮的K线。也可以在关键位置挂大单托市，制造虚假的支撑假象。K线形态、均线金叉、技术指标——这些都可以通过对倒、挂单等方式人为制造。</p>
      </div>
      <div class="info-card">
        <h4>成交量是"钱"堆出来的</h4>
        <p>成交量代表的是<strong>真实的资金流动</strong>。每一手成交，都意味着有人真的把钱花出去了，也有人真的把股票卖掉了。要伪造成交量，主力需要拿出真金白银来对倒——成本极高，而且容易被监管发现。</p>
      </div>
    </div>

    <div class="callout-tip">
      <strong>记住这个核心原则</strong>
      <p>价格告诉你市场"发生了什么"，成交量告诉你这个变化"靠不靠谱"。<strong>量在价先</strong>——成交量的变化总是领先于价格的变化，因为资金进场和离场都需要时间。</p>
    </div>

    <!-- 量价关系的三个基本规律 -->
    <h2 id="basic-rules">量价配合的三种基本关系</h2>

    <p>所有的量价分析，归根结底就是以下三种关系。把这三种关系理解透了，量价分析就掌握了一大半。</p>

    <h3 id="same-direction">一、量价同步（正常状态）</h3>

    <div class="rule-block bullish">
      <div class="rule-header">
        <span class="rule-badge">关系 1</span>
        <strong>价涨量增 / 价跌量缩</strong>
      </div>
      <p>价格上涨时成交量放大，价格下跌时成交量缩小。这是市场最<strong>健康</strong>的状态，说明趋势是由真实的资金推动的。</p>
      <ul>
        <li><strong>上涨放量</strong>：买方资金持续涌入，愿意用更高的价格买入，上涨有资金支撑，趋势可靠</li>
        <li><strong>下跌缩量</strong>：卖方力量衰竭，没有人愿意在低位继续抛售，空方力竭，底部临近</li>
      </ul>
    </div>

    <div class="rule-block bearish">
      <div class="rule-header">
        <span class="rule-badge">关系 2</span>
        <strong>价涨量缩 / 价跌量增（量价背离）</strong>
      </div>
      <p>价格和成交量方向相反，这是市场的<strong>危险信号</strong>，说明趋势缺乏资金支撑，随时可能反转。</p>
      <ul>
        <li><strong>上涨缩量</strong>：股价在涨但买的人越来越少，说明上涨动力不足，主力可能在拉高出货</li>
        <li><strong>下跌放量</strong>：股价在跌但卖的人越来越多，恐慌盘涌出，说明下跌趋势还会继续</li>
      </ul>
    </div>

    <div class="rule-block neutral">
      <div class="rule-header">
        <span class="rule-badge">关系 3</span>
        <strong>天量天价 / 地量地价</strong>
      </div>
      <p>成交量的极值往往对应价格的极值。这是判断<strong>顶部和底部</strong>最实用的经验法则。</p>
      <ul>
        <li><strong>天量天价</strong>：当成交量创出历史天量时，往往意味着市场情绪极度亢奋，顶部即将到来。因为能买的人都买完了，后续没有更多资金推动上涨</li>
        <li><strong>地量地价</strong>：当成交量萎缩到极致时，说明市场无人问津、情绪冰点，反而可能是底部区域。因为想卖的人早就卖完了</li>
      </ul>
    </div>

    <!-- 量在价先 -->
    <h2 id="volume-leads-price">"量在价先"的实战含义</h2>

    <p>所谓"量在价先"，就是成交量的变化总是比价格的变化<strong>更早</strong>反映市场方向。理解这个规律，你就能比别人更早发现机会和风险。</p>

    <div class="step-list">
      <div class="step-item">
        <div class="step-num">1</div>
        <div class="step-content">
          <h4>底部放量 → 上涨的前兆</h4>
          <p>股价还在低位徘徊，但成交量突然放大。这说明有聪明资金在悄悄入场吸筹。虽然价格暂时没涨（主力压价买入），但量已经先动了。一段时间后，筹码收集完毕，股价开始拉升。</p>
        </div>
      </div>
      <div class="step-item">
        <div class="step-num">2</div>
        <div class="step-content">
          <h4>高位缩量 → 下跌的前兆</h4>
          <p>股价还在高位甚至创新高，但成交量却不断萎缩。这说明推动上涨的资金已经后继乏力，主力可能已经悄悄出货。价格看起来还很漂亮，但量已经在发出警报。</p>
        </div>
      </div>
      <div class="step-item">
        <div class="step-num">3</div>
        <div class="step-content">
          <h4>突破放量 → 真突破的信号</h4>
          <p>股价突破关键压力位时，必须有成交量配合。放量突破说明有大量新资金认可这个价位并愿意进场，突破可信。如果无量突破，大概率是假突破，很快会跌回来。</p>
        </div>
      </div>
    </div>

    <!-- 量价关系的实战口诀 -->
    <h2 id="mnemonic">量价关系实战口诀</h2>

    <div class="mnemonic-box">
      <p class="mnemonic-text">量增价升，大胆进场<br>量缩价跌，继续观望<br>量增价跌，赶紧离场<br>量缩价升，警惕反转<br>天量天价，阶段顶部<br>地量地价，阶段底部</p>
    </div>

    <p>把这六句话记住，你就能在绝大多数行情中做出正确的方向判断。当然，实战中还需要结合具体的位置和形态来综合判断，但量价关系永远是第一位的参考。</p>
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

// ---- 量价关系综合图表：K线（上）+ 成交量（下） ----
const relationDates = (() => {
  const d = new Date()
  const arr: string[] = []
  for (let i = 79; i >= 0; i--) {
    const dt = new Date(d)
    dt.setDate(dt.getDate() - i)
    arr.push(`${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`)
  }
  return arr
})()

// 构造数据：前40天上涨放量 → 中间20天回调缩量 → 后20天再次上涨但量能衰减（量价背离）
const relationData = (() => {
  const ohlc: number[][] = []
  const volumes: number[] = []
  let price = 20
  // 阶段1（0-39）：价涨量增 — 健康上涨
  for (let i = 0; i < 40; i++) {
    const up = Math.random() > 0.2
    const change = (Math.random() * 1.2 + 0.3) * (up ? 1 : -0.5)
    const open = price
    const close = +(open + change).toFixed(2)
    const high = +Math.max(open, close + Math.random() * 0.6).toFixed(2)
    const low = +Math.min(open, close - Math.random() * 0.4).toFixed(2)
    ohlc.push([open, close, high, low])
    const baseVol = 2_000_000 + i * 60_000
    volumes.push(Math.floor(baseVol + Math.random() * 1_500_000))
    price = close
  }
  // 阶段2（40-59）：价跌量缩 — 缩量回调
  for (let i = 0; i < 20; i++) {
    const down = Math.random() > 0.3
    const change = (Math.random() * 0.7 + 0.2) * (down ? -1 : 0.3)
    const open = price
    const close = +(open + change).toFixed(2)
    const high = +Math.max(open, close + Math.random() * 0.4).toFixed(2)
    const low = +Math.min(open, close - Math.random() * 0.5).toFixed(2)
    ohlc.push([open, close, high, low])
    const baseVol = 3_500_000 - i * 120_000
    volumes.push(Math.floor(Math.max(600_000, baseVol + Math.random() * 800_000)))
    price = close
  }
  // 阶段3（60-79）：价涨量缩 — 量价背离，危险信号
  for (let i = 0; i < 20; i++) {
    const up = Math.random() > 0.35
    const change = (Math.random() * 1.0 + 0.2) * (up ? 1 : -0.6)
    const open = price
    const close = +(open + change).toFixed(2)
    const high = +Math.max(open, close + Math.random() * 0.8).toFixed(2)
    const low = +Math.min(open, close - Math.random() * 0.5).toFixed(2)
    ohlc.push([open, close, high, low])
    const baseVol = 1_800_000 - i * 50_000
    volumes.push(Math.floor(Math.max(400_000, baseVol + Math.random() * 600_000)))
    price = close
  }
  return { ohlc, volumes }
})()

const relationChartOption = computed(() => {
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
    axisPointer: {
      link: [{ xAxisIndex: 'all' }],
      label: { backgroundColor: isDark.value ? '#334155' : '#cbd5e1' },
    },
    grid: [
      { left: '8%', right: '3%', top: '14%', height: '46%' },
      { left: '8%', right: '3%', top: '68%', height: '20%' },
    ],
    xAxis: [
      {
        type: 'category',
        data: relationDates,
        gridIndex: 0,
        axisLine: { lineStyle: { color: '#334155' } },
        axisTick: { show: false },
        axisLabel: { show: false },
        splitLine: { show: false },
      },
      {
        type: 'category',
        data: relationDates,
        gridIndex: 1,
        axisLine: { lineStyle: { color: '#334155' } },
        axisTick: { show: false },
        axisLabel: { color: '#64748b', fontSize: 10, formatter: (v: string) => v.slice(5), interval: 9 },
        splitLine: { show: false },
      },
    ],
    yAxis: [
      {
        scale: true,
        gridIndex: 0,
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { lineStyle: { color: gridColor } },
        axisLabel: { color: '#64748b', fontSize: 11 },
      },
      {
        gridIndex: 1,
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { lineStyle: { color: gridColor } },
        axisLabel: { color: '#64748b', fontSize: 10, formatter: (v: number) => v >= 1e6 ? `${(v/1e6).toFixed(1)}M` : `${(v/1000).toFixed(0)}K` },
      },
    ],
    series: [
      {
        name: 'K线',
        type: 'candlestick',
        xAxisIndex: 0,
        yAxisIndex: 0,
        data: relationData.ohlc,
        itemStyle: {
          color: '#ef4444',
          color0: '#22c55e',
          borderColor: '#ef4444',
          borderColor0: '#22c55e',
        },
        markArea: {
          silent: true,
          data: [
            [
              { xAxis: relationDates[0], itemStyle: { color: 'rgba(239,68,68,0.04)' } },
              { xAxis: relationDates[39] },
            ],
            [
              { xAxis: relationDates[40], itemStyle: { color: 'rgba(34,197,94,0.03)' } },
              { xAxis: relationDates[59] },
            ],
            [
              { xAxis: relationDates[60], itemStyle: { color: 'rgba(245,184,46,0.06)' } },
              { xAxis: relationDates[79] },
            ],
          ],
          label: { show: true, position: 'insideTop', color: isDark.value ? '#94a3b8' : '#64748b', fontSize: 11,
            formatter: (p: any) => {
              if (p.dataIndex !== undefined) return ''
              return ['价涨量增', '价跌量缩', '量价背离'][p.componentIndex - 5] || ''
            }
          },
        },
      },
      {
        name: '成交量',
        type: 'bar',
        xAxisIndex: 1,
        yAxisIndex: 1,
        data: relationData.volumes.map((v, i) => {
          const item = relationData.ohlc[i]
          return { value: v, itemStyle: { color: item[1] >= item[0] ? 'rgba(239,68,68,0.55)' : 'rgba(34,197,94,0.55)' } }
        }),
      },
    ],
  }
})

const outlineData = [
  { id: 'title', title: '量价关系', level: 1 },
  { id: 'why-real', title: '为什么成交量不会骗人', level: 2 },
  { id: 'basic-rules', title: '量价配合的三种基本关系', level: 2 },
  { id: 'same-direction', title: '量价同步 / 量价背离 / 天量天价', level: 3 },
  { id: 'volume-leads-price', title: '"量在价先"的实战含义', level: 2 },
  { id: 'mnemonic', title: '量价关系实战口诀', level: 2 },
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

.card-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin: 1.25rem 0;
}
@media (max-width: 640px) {
  .card-grid { grid-template-columns: 1fr; }
}

.info-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
}
.info-card h4 {
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
  color: var(--vp-c-brand-1);
}
.info-card p {
  margin: 0;
  font-size: 0.9rem;
}

.rule-block {
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
  margin-bottom: 1.25rem;
  border-left: 4px solid transparent;
}
.rule-block.bullish {
  background: rgba(239, 68, 68, 0.05);
  border-left-color: #ef4444;
}
.rule-block.bearish {
  background: rgba(34, 197, 94, 0.05);
  border-left-color: #22c55e;
}
.rule-block.neutral {
  background: rgba(245, 184, 46, 0.06);
  border-left-color: #f5b82e;
}
.rule-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}
.rule-badge {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.15rem 0.6rem;
  border-radius: 4px;
  background: var(--vp-c-bg-mute);
  color: var(--vp-c-text-3);
}
.rule-block p { margin: 0 0 0.5rem; }
.rule-block ul {
  padding-left: 1.2rem;
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}
.rule-block li { margin-bottom: 0.3rem; }

.step-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1.25rem 0;
}
.step-item {
  display: flex;
  gap: 1rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
}
.step-num {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.9rem;
}
.step-content h4 {
  margin: 0 0 0.3rem;
  font-size: 1rem;
  font-weight: 600;
}
.step-content p {
  margin: 0;
  font-size: 0.88rem;
}

.mnemonic-box {
  background: var(--vp-c-bg-soft);
  border: 2px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.5rem 2rem;
  margin: 1.25rem 0;
}
.mnemonic-text {
  font-size: 1.1rem;
  line-height: 2.2;
  font-weight: 600;
  text-align: center;
  color: var(--vp-c-text-1);
  margin: 0;
}
</style>
