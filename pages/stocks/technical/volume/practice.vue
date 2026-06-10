<template>
  <div class="volume-practice-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">量价实战 —— 如何通过量能判断趋势真假</h1>
    <p class="page-intro">
      学会了量价理论，最终要落到实战中。这一篇把前面学到的知识串起来，告诉你<strong>在实际看盘时怎么用成交量来判断趋势的真假、找到买卖时机</strong>。
    </p>

    <!-- 真突破vs假突破 -->
    <h2 id="real-fake-break">一、真突破 vs 假突破 —— 量能说了算</h2>

    <p>在技术分析中，最让人头疼的就是"假突破"——股价看似突破了关键位置，你一追进去，它又跌回来了。判断突破是真是假，<strong>成交量是最可靠的裁判</strong>。</p>

    <div class="compare-grid">
      <div class="compare-card real">
        <h4>真突破：放量突破 + 缩量回踩</h4>
        <ul>
          <li>突破关键压力位时，<strong>成交量明显放大</strong>（至少是前几日均量的1.5倍以上）</li>
          <li>突破后如果回踩，成交量<strong>迅速萎缩</strong>，说明抛压不大</li>
          <li>回踩不跌破突破位置（压力位变支撑位）</li>
          <li>回踩后重新放量上攻，确认突破有效</li>
        </ul>
        <p class="verdict good">结论：真突破 = 放量过 + 缩量回 + 再放量起</p>
      </div>
      <div class="compare-card fake">
        <h4>假突破：无量突破 + 放量回落</h4>
        <ul>
          <li>突破关键位置时，<strong>成交量没有明显放大</strong>，甚至缩量突破</li>
          <li>突破后无法站稳，很快跌回突破位置以下</li>
          <li>回落时成交量放大，说明抛压沉重</li>
          <li>K线出现长上影线，说明上方卖盘很强</li>
        </ul>
        <p class="verdict bad">结论：假突破 = 无量过 + 站不稳 + 放量跌回</p>
      </div>
    </div>

    <div class="callout-tip">
      <strong>实战技巧</strong>
      <p>看到突破信号，不要急着追。等确认：突破时有没有放量？突破后有没有站稳？如果是真突破，不在乎晚一两天进场，少赚几个点比被假突破套住要好得多。</p>
    </div>

    <ECharts :option="breakoutOption" zoom />
    <p class="chart-note">真突破与假突破的对比：左侧<span style="color:#ef4444;font-weight:bold">真突破</span>——突破时放量，回踩缩量不破支撑，之后再次放量上攻。右侧<span style="color:#22c55e;font-weight:bold">假突破</span>——无量突破后又放量跌回，是典型的诱多陷阱。</p>

    <!-- 量能确认趋势 -->
    <h2 id="confirm-trend">二、用成交量确认趋势的四个方法</h2>

    <h3 id="method-1">方法一：上涨放量、回调缩量 = 上升趋势确认</h3>
    <p>在一段上升趋势中，每一波上涨都放量、每一波回调都缩量，这说明资金在不断接力、抛压始终不重，是<strong>最健康的上涨形态</strong>。这种走势可以安心持股，直到看到放量滞涨或放量下跌的信号。</p>

    <h3 id="method-2">方法二：下跌放量、反弹缩量 = 下跌趋势确认</h3>
    <p>在一段下跌趋势中，每一次下跌都放量、每一次反弹都缩量，说明空方力量很强、多方无力反抗，趋势还将继续下跌。这种走势不要轻易抄底，要等缩量企稳。</p>

    <h3 id="method-3">方法三：量能萎缩 + 波动收窄 = 变盘前兆</h3>
    <p>当成交量持续萎缩到极致水平，同时股价的波动幅度也越来越小时，说明市场进入了"僵持"状态——买卖双方都不敢轻易动手。这种状态不会持续太久的，<strong>量缩到极致就会变盘</strong>。向上还是向下？看往哪个方向放量突破。</p>

    <h3 id="method-4">方法四：量堆识别主力行为</h3>
    <p>"量堆"是指成交量在一段时间内持续高于正常水平，形成"一堆一堆"的量能聚集。量堆出现的位置和形态，能帮你判断主力在干什么。</p>
    <ul>
      <li><strong>低位量堆</strong>：主力在建仓，量大但股价涨幅不大（主力压价吸筹）</li>
      <li><strong>拉升中的量堆</strong>：主力在拉升，量价同步放大，行情最火爆的阶段</li>
      <li><strong>高位量堆</strong>：主力在出货，量大但股价涨不动（放量滞涨）</li>
    </ul>

    <!-- 看盘口诀 -->
    <h2 id="mnemonic">三、量能看盘实战口诀</h2>

    <p>这些口诀是老股民用真金白银换来的经验，每一句都有深刻的实战含义。</p>

    <div class="koujue-list">
      <div class="koujue-item">
        <span class="koujue-num">01</span>
        <div class="koujue-content">
          <p class="koujue-text">"量在价先，看量知价"</p>
          <p class="koujue-explain">成交量的变化领先于价格的变化。低位异动放量，大概率后续要涨；高位异常放量，大概率后续要跌。</p>
        </div>
      </div>
      <div class="koujue-item">
        <span class="koujue-num">02</span>
        <div class="koujue-content">
          <p class="koujue-text">"价涨量增是好事，价涨量缩要小心"</p>
          <p class="koujue-explain">上涨过程中，如果成交量越来越大，说明资金在加速进场。如果价格涨了但量跟不上，说明多方力量在衰减。</p>
        </div>
      </div>
      <div class="koujue-item">
        <span class="koujue-num">03</span>
        <div class="koujue-content">
          <p class="koujue-text">"放量不涨，见顶信号；缩量不跌，见底信号"</p>
          <p class="koujue-explain">成交量很大但股价就是涨不上去（放量滞涨），说明有大量卖盘在压制，很可能是顶部。成交量很小但股价也跌不下去了（缩量止跌），说明抛压已经耗尽，很可能是底部。</p>
        </div>
      </div>
      <div class="koujue-item">
        <span class="koujue-num">04</span>
        <div class="koujue-content">
          <p class="koujue-text">"天量不过三，过三必变盘"</p>
          <p class="koujue-explain">天量（成交量极大）如果连续出现不超过三天，往往只是短期情绪爆发。如果连续三天以上都是天量水平，说明市场出现了根本性的变化，趋势即将反转或加速。</p>
        </div>
      </div>
      <div class="koujue-item">
        <span class="koujue-num">05</span>
        <div class="koujue-content">
          <p class="koujue-text">"底部放量可关注，顶部放量赶快跑"</p>
          <p class="koujue-explain">同样的放量，在底部和顶部的含义完全不同。底部放量是机会，代表新资金入场；顶部放量是风险，代表主力在出货给追高的人。</p>
        </div>
      </div>
    </div>

    <!-- 实战检查清单 -->
    <h2 id="checklist">四、每日看盘量能检查清单</h2>

    <p>每天收盘后，花5分钟对照这个清单检查一遍，养成习惯后量价分析会越来越熟练。</p>

    <div class="checklist">
      <div class="check-item">
        <input type="checkbox" disabled class="check-box" />
        <span>今天的成交量相比昨天和5日均量，是放大还是缩小？</span>
      </div>
      <div class="check-item">
        <input type="checkbox" disabled class="check-box" />
        <span>价格涨了还是跌了？量价是同向还是背离？</span>
      </div>
      <div class="check-item">
        <input type="checkbox" disabled class="check-box" />
        <span>今天有没有出现"放量滞涨"或"缩量止跌"的信号？</span>
      </div>
      <div class="check-item">
        <input type="checkbox" disabled class="check-box" />
        <span>当前处于高位还是低位？同样的量在不同位置含义不同。</span>
      </div>
      <div class="check-item">
        <input type="checkbox" disabled class="check-box" />
        <span>换手率是否异常？（低于2%或高于10%都需要关注）</span>
      </div>
      <div class="check-item">
        <input type="checkbox" disabled class="check-box" />
        <span>有没有关键位置的突破？突破时有没有放量确认？</span>
      </div>
      <div class="check-item">
        <input type="checkbox" disabled class="check-box" />
        <span>如果持有的股票出现高位放量，我是否应该减仓？</span>
      </div>
    </div>

    <!-- 总结 -->
    <h2 id="summary">总结：量价分析的核心心法</h2>

    <div class="summary-box">
      <p>量价分析说到底，就是回答两个问题：</p>
      <ol>
        <li><strong>钱在往哪里流？</strong>—— 放量的方向就是资金流动的方向</li>
        <li><strong>现在的趋势有资金支撑吗？</strong>—— 量价同步就是有支撑，量价背离就是没支撑</li>
      </ol>
      <p>把这两个问题搞清楚，量价分析就掌握了精髓。剩下的就是多看、多练，在实战中积累看盘经验。</p>
      <p class="last-word">记住：<strong>K线会说谎，均线会滞后，指标会钝化，但成交量永远不会骗人。</strong></p>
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

// ---- 真突破 vs 假突破对比图 ----
const boDates = (() => {
  const d = new Date(); const arr: string[] = []
  for (let i = 79; i >= 0; i--) {
    const dt = new Date(d); dt.setDate(dt.getDate() - i)
    arr.push(`${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`)
  }
  return arr
})()

const breakoutData = (() => {
  const ohlc: number[][] = []; const vols: number[] = []
  let p = 25
  // 0-24: 横盘震荡（压力位约32）
  for (let i = 0; i < 25; i++) {
    const c = +(p + (Math.random() - 0.5) * 0.8).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.4).toFixed(2), +(Math.min(p, c) - Math.random() * 0.4).toFixed(2)])
    vols.push(Math.floor(1_000_000 + Math.random() * 600_000))
    p = c
  }
  // 25-34: 缩量小幅上涨逼近压力位
  for (let i = 0; i < 10; i++) {
    const c = +(p + (Math.random() * 0.5 + 0.1)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.3).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(800_000 + Math.random() * 400_000))
    p = c
  }
  // 35-39: 真突破！放量突破压力位
  for (let i = 0; i < 5; i++) {
    const c = +(p + (Math.random() * 1.5 + 0.5)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.5).toFixed(2), +(Math.min(p, c) - Math.random() * 0.2).toFixed(2)])
    vols.push(Math.floor(3_500_000 + Math.random() * 2_500_000))
    p = c
  }
  // 40-47: 缩量回踩（不破支撑）
  for (let i = 0; i < 8; i++) {
    const c = +(p - (Math.random() * 0.5 + 0.05)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.3).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(600_000 + Math.random() * 400_000))
    p = c
  }
  // 48-59: 再次放量上攻 — 真突破确认
  for (let i = 0; i < 12; i++) {
    const c = +(p + (Math.random() * 1.0 + 0.3) * (Math.random() > 0.15 ? 1 : -0.3)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.5).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(2_000_000 + Math.random() * 1_500_000))
    p = c
  }
  // 60-64: 假突破！无量上冲
  for (let i = 0; i < 5; i++) {
    const c = +(p + (Math.random() * 1.2 + 0.3)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.6).toFixed(2), +(Math.min(p, c) - Math.random() * 0.3).toFixed(2)])
    vols.push(Math.floor(900_000 + Math.random() * 500_000))
    p = c
  }
  // 65-79: 放量跌回 — 假突破确认，诱多陷阱
  for (let i = 0; i < 15; i++) {
    const c = +(p - (Math.random() * 1.8 + 0.4)).toFixed(2)
    ohlc.push([p, c, +(Math.max(p, c) + Math.random() * 0.4).toFixed(2), +(Math.min(p, c) - Math.random() * 0.5).toFixed(2)])
    vols.push(Math.floor(2_500_000 + Math.random() * 2_000_000))
    p = c
  }
  return { ohlc, vols }
})()

const breakoutOption = computed(() => {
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
      { type: 'category', data: boDates, gridIndex: 0, axisLine: { lineStyle: { color: '#334155' } }, axisTick: { show: false }, axisLabel: { show: false }, splitLine: { show: false } },
      { type: 'category', data: boDates, gridIndex: 1, axisLine: { lineStyle: { color: '#334155' } }, axisTick: { show: false }, axisLabel: { color: '#64748b', fontSize: 10, formatter: (v: string) => v.slice(5), interval: 9 }, splitLine: { show: false } },
    ],
    yAxis: [
      { scale: true, gridIndex: 0, axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { color: gridColor } }, axisLabel: { color: '#64748b', fontSize: 11 } },
      { gridIndex: 1, axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { color: gridColor } }, axisLabel: { color: '#64748b', fontSize: 10, formatter: (v: number) => v >= 1e6 ? `${(v/1e6).toFixed(1)}M` : `${(v/1000).toFixed(0)}K` } },
    ],
    series: [
      {
        name: 'K线', type: 'candlestick', xAxisIndex: 0, yAxisIndex: 0, data: breakoutData.ohlc,
        itemStyle: { color: '#ef4444', color0: '#22c55e', borderColor: '#ef4444', borderColor0: '#22c55e' },
        markLine: {
          silent: true, symbol: 'none',
          label: { color: '#f5b82e', fontSize: 10.5, fontWeight: 'bold', formatter: (p: any) => p.name },
          data: [
            { name: '压力位', yAxis: 37, lineStyle: { color: '#f5b82e', type: 'dashed', width: 1.5 } },
            { name: '真突破', xAxis: boDates[37], lineStyle: { color: '#ef4444' } },
            { name: '假突破', xAxis: boDates[62], lineStyle: { color: '#22c55e' } },
          ],
        },
        markArea: {
          silent: true,
          data: [
            [{ xAxis: boDates[35], itemStyle: { color: 'rgba(239,68,68,0.06)' } }, { xAxis: boDates[59] }],
            [{ xAxis: boDates[60], itemStyle: { color: 'rgba(34,197,94,0.05)' } }, { xAxis: boDates[79] }],
          ],
          label: { show: true, position: 'insideTop', color: isDark.value ? '#94a3b8' : '#64748b', fontSize: 10.5 },
        },
      },
      {
        name: '成交量', type: 'bar', xAxisIndex: 1, yAxisIndex: 1,
        data: breakoutData.vols.map((v, i) => ({
          value: v,
          itemStyle: { color: breakoutData.ohlc[i][1] >= breakoutData.ohlc[i][0] ? 'rgba(239,68,68,0.55)' : 'rgba(34,197,94,0.55)' },
        })),
      },
    ],
  }
})

const outlineData = [
  { id: 'title', title: '量价实战', level: 1 },
  { id: 'real-fake-break', title: '真突破 vs 假突破', level: 2 },
  { id: 'confirm-trend', title: '用成交量确认趋势', level: 2 },
  { id: 'method-1', title: '上涨放量回调缩量', level: 3 },
  { id: 'method-2', title: '下跌放量反弹缩量', level: 3 },
  { id: 'method-3', title: '量能萎缩变盘前兆', level: 3 },
  { id: 'method-4', title: '量堆识别主力行为', level: 3 },
  { id: 'mnemonic', title: '量能看盘实战口诀', level: 2 },
  { id: 'checklist', title: '每日看盘检查清单', level: 2 },
  { id: 'summary', title: '总结', level: 2 },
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

ul, ol {
  padding-left: 1.2rem;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}
li { margin-bottom: 0.3rem; }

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
.compare-card.real {
  background: rgba(239, 68, 68, 0.04);
}
.compare-card.fake {
  background: rgba(34, 197, 94, 0.04);
}
.compare-card h4 {
  margin: 0 0 0.75rem;
  font-size: 1.05rem;
  font-weight: 700;
}
.compare-card ul { font-size: 0.88rem; }
.verdict {
  font-weight: 700 !important;
  margin-top: 0.75rem !important;
  font-size: 0.9rem;
}
.verdict.good { color: #ef4444 !important; }
.verdict.bad { color: #22c55e !important; }

.koujue-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 1.25rem 0;
}
.koujue-item {
  display: flex;
  gap: 1rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.15rem 1.5rem;
  align-items: flex-start;
}
.koujue-num {
  flex-shrink: 0;
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--vp-c-brand-1);
  opacity: 0.6;
  line-height: 1.4;
}
.koujue-text {
  font-weight: 700;
  font-size: 1rem;
  color: var(--vp-c-text-1);
  margin: 0 0 0.25rem !important;
}
.koujue-explain {
  font-size: 0.87rem;
  margin: 0 !important;
}

.checklist {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin: 1rem 0;
}
.check-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 1rem;
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}
.check-box {
  width: 17px;
  height: 17px;
  flex-shrink: 0;
  accent-color: var(--vp-c-brand-1);
}

.summary-box {
  background: var(--vp-c-bg-soft);
  border: 2px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.5rem 2rem;
  margin: 1.25rem 0;
}
.summary-box p { margin: 0 0 0.75rem; }
.summary-box ol { margin: 0 0 0.75rem; }
.summary-box .last-word {
  font-size: 1.05rem;
  color: var(--vp-c-brand-1);
  margin-top: 1rem;
}

.chart-note {
  font-size: 0.85rem;
  color: var(--vp-c-text-3);
  text-align: center;
  margin-top: 0.3rem;
  font-style: italic;
}
</style>
