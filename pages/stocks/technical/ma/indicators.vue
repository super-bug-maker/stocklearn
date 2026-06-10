<template>
  <div class="indicators-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">常用指标解析 —— 用一组图看懂指标该怎么配合</h1>
    <p class="page-intro">
      技术指标不是越多越好。真正实用的做法，是先知道每一类指标在回答什么问题：趋势类指标判断方向，超买超卖类指标寻找节奏，量价资金类指标验证真假，辅助类指标负责过滤噪音和优化买卖点。
    </p>

    <div class="indicator-map">
      <div v-for="group in groups" :key="group.id" class="map-card">
        <span class="map-index">{{ group.index }}</span>
        <div>
          <h2 :id="group.id">{{ group.title }}</h2>
          <p>{{ group.summary }}</p>
          <div class="indicator-tags">
            <span v-for="item in group.items" :key="item">{{ item }}</span>
          </div>
        </div>
      </div>
    </div>

    <section v-for="group in groups" :key="`${group.id}-section`" class="indicator-section">
      <div class="section-heading">
        <span>{{ group.index }}</span>
        <div>
          <h2 :id="`${group.id}-detail`">{{ group.title }}</h2>
          <p>{{ group.detail }}</p>
        </div>
      </div>

      <article v-for="indicator in indicatorsByGroup[group.id]" :key="indicator.id" class="indicator-card">
        <div class="indicator-copy">
          <div class="indicator-title-row">
            <span class="indicator-code">{{ indicator.code }}</span>
            <h3 :id="indicator.id">{{ indicator.name }}</h3>
          </div>
          <p>{{ indicator.intro }}</p>
          <dl>
            <div>
              <dt>重点看</dt>
              <dd>{{ indicator.read }}</dd>
            </div>
            <div>
              <dt>常见误区</dt>
              <dd>{{ indicator.trap }}</dd>
            </div>
          </dl>
        </div>

        <div class="indicator-chart">
          <ECharts
            :option="indicator.option"
            :height="indicator.height || 320"
            :min-height="indicator.height || 320"
            :zoom="indicator.zoom !== false"
          />
        </div>
      </article>
    </section>

    <div class="summary-box">
      <p><strong>实战组合顺序：</strong>先用 MA、BOLL、MACD 判断能不能做，再用 KDJ、RSI、W&R 找节奏，然后用 VOL、OBV、DDE、筹码分布验证是否有资金和成本支撑，最后用 SAR、CCI 过滤掉追涨杀跌的冲动。</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDark } from '@vueuse/core'
import { calcBoll, calcMA } from '~/utils/chartData'

const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: 'light',
})

const outlineData = [
  { id: 'title', title: '常用指标解析', level: 1 },
  { id: 'trend', title: '趋势类指标', level: 2 },
  { id: 'macd', title: 'MACD', level: 3 },
  { id: 'ma', title: 'MA', level: 3 },
  { id: 'boll', title: 'BOLL', level: 3 },
  { id: 'expma', title: 'EXPMA', level: 3 },
  { id: 'oscillator', title: '超买超卖类指标', level: 2 },
  { id: 'kdj', title: 'KDJ', level: 3 },
  { id: 'rsi', title: 'RSI', level: 3 },
  { id: 'wr', title: 'W&R', level: 3 },
  { id: 'volume-fund', title: '量价与资金类指标', level: 2 },
  { id: 'vol', title: 'VOL', level: 3 },
  { id: 'obv', title: 'OBV', level: 3 },
  { id: 'dde', title: 'DDE', level: 3 },
  { id: 'chip', title: '筹码分布', level: 3 },
  { id: 'assist', title: '辅助类指标', level: 2 },
  { id: 'sar', title: 'SAR', level: 3 },
  { id: 'cci', title: 'CCI', level: 3 },
]

const groups = [
  {
    id: 'trend',
    index: '01',
    title: '趋势类指标（判断方向与强弱）',
    summary: '回答“行情往哪边走，强不强”。',
    detail: '趋势类指标适合先看，用来决定当前是顺势参与、等待回踩，还是干脆不碰。',
    items: ['MACD', 'MA', 'BOLL', 'EXPMA'],
  },
  {
    id: 'oscillator',
    index: '02',
    title: '超买超卖类指标（判断拐点与高低位）',
    summary: '回答“涨跌是否过头，节奏是否该变”。',
    detail: '这类指标反应灵敏，适合在震荡和波段中找节奏，但不能脱离趋势背景单独下结论。',
    items: ['KDJ', 'RSI', 'W&R'],
  },
  {
    id: 'volume-fund',
    index: '03',
    title: '量价与资金类指标（验证真假、追踪主力）',
    summary: '回答“这波上涨或下跌有没有资金配合”。',
    detail: '价格可以被短线情绪推一下，但持续行情通常需要成交量、能量和成本结构一起确认。',
    items: ['VOL', 'OBV', 'DDE', '筹码分布'],
  },
  {
    id: 'assist',
    index: '04',
    title: '辅助类指标（过滤噪音、优化买卖点）',
    summary: '回答“是否该执行，哪里更适合执行”。',
    detail: '辅助类指标不适合当主判断，但很适合给趋势和节奏判断加一道风控过滤。',
    items: ['SAR', 'CCI'],
  },
]

const dates = Array.from({ length: 96 }, (_, i) => {
  const d = new Date(2026, 0, 5 + i)
  return `${d.getMonth() + 1}-${String(d.getDate()).padStart(2, '0')}`
})

const priceData = (() => {
  const closes: number[] = []
  const ohlc: number[][] = []
  const volumes: number[] = []
  let price = 42

  for (let i = 0; i < dates.length; i++) {
    const wave = Math.sin(i / 6) * 0.52 + Math.cos(i / 15) * 0.32
    const trend = i < 22 ? 0.08 : i < 52 ? 0.33 : i < 72 ? -0.12 : 0.18
    const shake = Math.sin(i * 1.7) * 0.22
    const open = price
    const close = +(open + trend + wave + shake).toFixed(2)
    const high = +(Math.max(open, close) + 0.72 + Math.abs(Math.sin(i)) * 0.35).toFixed(2)
    const low = +(Math.min(open, close) - 0.62 - Math.abs(Math.cos(i / 2)) * 0.28).toFixed(2)
    const volBoost = i > 25 && i < 55 ? 1.6 : i > 70 ? 1.25 : 1
    ohlc.push([+open.toFixed(2), close, high, low])
    closes.push(close)
    volumes.push(Math.round((120 + Math.abs(close - open) * 95 + i * 1.4 + Math.sin(i / 3) * 32) * volBoost))
    price = close
  }

  return { closes, ohlc, volumes }
})()

function ema(values: number[], period: number) {
  const result: number[] = []
  const factor = 2 / (period + 1)
  values.forEach((value, index) => {
    result.push(index === 0 ? value : +(value * factor + result[index - 1]! * (1 - factor)).toFixed(2))
  })
  return result
}

function stochasticLine(phase = 0, invert = false) {
  return dates.map((_, i) => {
    const raw = 50 + Math.sin(i / 7 + phase) * 35 + Math.sin(i / 2.8) * 7
    const value = invert ? 100 - raw : raw
    return +Math.max(4, Math.min(96, value)).toFixed(1)
  })
}

function macdData() {
  const fast = ema(priceData.closes, 12)
  const slow = ema(priceData.closes, 26)
  const dif = fast.map((value, index) => +(value - slow[index]!).toFixed(2))
  const dea = ema(dif, 9)
  const bars = dif.map((value, index) => +((value - dea[index]!) * 2).toFixed(2))
  return { dif, dea, bars }
}

function obvData() {
  let total = 0
  return priceData.closes.map((close, index) => {
    if (index === 0) return 0
    total += close >= priceData.closes[index - 1]! ? priceData.volumes[index]! : -priceData.volumes[index]!
    return Math.round(total / 100)
  })
}

function ddeData() {
  return dates.map((_, i) => +(Math.sin(i / 5) * 0.7 + Math.cos(i / 13) * 0.45 + (i > 28 && i < 54 ? 0.55 : -0.08)).toFixed(2))
}

function sarData() {
  return priceData.closes.map((close, i) => {
    const direction = i < 58 || i > 75 ? -1 : 1
    return +(close + direction * (1.4 + Math.sin(i / 4) * 0.25)).toFixed(2)
  })
}

const palette = computed(() => {
  const dark = isDark.value
  return {
    bg: dark ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)',
    text: dark ? '#e2e8f0' : '#1e293b',
    muted: dark ? '#94a3b8' : '#64748b',
    grid: dark ? '#1e293b' : '#e2e8f0',
  }
})

function baseOption() {
  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: palette.value.bg,
      borderColor: '#334155',
      textStyle: { color: palette.value.text, fontSize: 12 },
    },
    legend: {
      top: 4,
      textStyle: { color: palette.value.muted, fontSize: 10 },
      itemWidth: 16,
      itemHeight: 3,
    },
    grid: { left: '8%', right: '4%', top: '15%', bottom: '16%' },
    xAxis: {
      type: 'category',
      data: dates,
      axisLine: { lineStyle: { color: '#334155' } },
      axisTick: { show: false },
      axisLabel: { color: palette.value.muted, fontSize: 10, interval: 11 },
      splitLine: { show: false },
    },
    yAxis: {
      scale: true,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: palette.value.muted, fontSize: 11 },
      splitLine: { lineStyle: { color: palette.value.grid } },
    },
  }
}

function priceSeries(name = '收盘价') {
  return {
    name,
    type: 'line',
    data: priceData.closes,
    smooth: true,
    showSymbol: false,
    lineStyle: { width: 2, color: '#f5b82e' },
  }
}

function levelLine(yAxis: number, color: string) {
  return { yAxis, lineStyle: { color, type: 'dashed', width: 1 }, label: { color, formatter: String(yAxis) } }
}

const indicatorsByGroup = computed<Record<string, any[]>>(() => {
  const macd = macdData()
  const boll = calcBoll(priceData.closes, 20, 2)
  const k = stochasticLine()
  const d = calcMA(k, 3)
  const j = k.map((value, index) => +(3 * value - 2 * d[index]!).toFixed(1))
  const rsi = stochasticLine(0.6)
  const wr = stochasticLine(1.2, true).map(value => +(value - 100).toFixed(1))
  const dde = ddeData()
  const cci = dates.map((_, i) => +(Math.sin(i / 6) * 135 + Math.cos(i / 2.7) * 34).toFixed(1))

  return {
    trend: [
      {
        id: 'macd',
        code: 'MACD',
        name: '指数平滑异同移动平均线',
        intro: 'MACD 用 DIF、DEA 和红绿柱展示中期动能。当 DIF 上穿 DEA、红柱放大时，说明多头动能增强；反过来绿柱扩大，则空头动能增强。',
        read: '看零轴上下、DIF/DEA 交叉、红绿柱面积变化。零轴上方的金叉，比零轴下方的金叉更强。',
        trap: 'MACD 有滞后性，不能用它抢最低点；震荡行情里频繁金叉死叉容易误导。',
        option: {
          ...baseOption(),
          legend: { ...baseOption().legend, data: ['DIF', 'DEA', 'MACD柱'] },
          series: [
            { name: 'DIF', type: 'line', data: macd.dif, showSymbol: false, lineStyle: { color: '#38bdf8', width: 2 } },
            { name: 'DEA', type: 'line', data: macd.dea, showSymbol: false, lineStyle: { color: '#f5b82e', width: 2 } },
            { name: 'MACD柱', type: 'bar', data: macd.bars, itemStyle: { color: (p: any) => p.value >= 0 ? 'rgba(239,68,68,0.7)' : 'rgba(34,197,94,0.7)' } },
          ],
        },
      },
      {
        id: 'ma',
        code: 'MA',
        name: '移动平均线',
        intro: 'MA 是最基础的趋势工具，反映一段时间内的平均成本。短均线看短期节奏，长均线看趋势方向。',
        read: '看均线方向、排列和股价位置。多头排列且股价在均线上方，趋势更健康。',
        trap: '均线越短越敏感，假信号越多；均线越长越稳定，但买卖提示越滞后。',
        option: {
          ...baseOption(),
          legend: { ...baseOption().legend, data: ['收盘价', 'MA10', 'MA30', 'MA60'] },
          series: [
            priceSeries(),
            { name: 'MA10', type: 'line', data: calcMA(priceData.closes, 10), showSymbol: false, lineStyle: { color: '#38bdf8', width: 1.8 } },
            { name: 'MA30', type: 'line', data: calcMA(priceData.closes, 30), showSymbol: false, lineStyle: { color: '#a78bfa', width: 1.8 } },
            { name: 'MA60', type: 'line', data: calcMA(priceData.closes, 60), showSymbol: false, lineStyle: { color: '#ef4444', width: 1.8 } },
          ],
        },
      },
      {
        id: 'boll',
        code: 'BOLL',
        name: '布林带',
        intro: 'BOLL 用中轨、上轨和下轨展示价格波动区间。轨道张口表示波动放大，轨道收口表示行情压缩。',
        read: '看价格在中轨上下、是否贴上轨强势运行、轨道是否突然张口。',
        trap: '碰上轨不等于马上卖，强趋势里股价可以沿着上轨走很久。',
        option: {
          ...baseOption(),
          legend: { ...baseOption().legend, data: ['收盘价', '上轨', '中轨', '下轨'] },
          series: [
            priceSeries(),
            { name: '上轨', type: 'line', data: boll.upper, showSymbol: false, lineStyle: { color: '#ef4444', width: 1.5 } },
            { name: '中轨', type: 'line', data: boll.ma, showSymbol: false, lineStyle: { color: '#f5b82e', width: 1.5 } },
            { name: '下轨', type: 'line', data: boll.lower, showSymbol: false, lineStyle: { color: '#22c55e', width: 1.5 } },
          ],
        },
      },
      {
        id: 'expma',
        code: 'EXPMA',
        name: '指数平均线',
        intro: 'EXPMA 给近期价格更高权重，比普通 MA 更灵敏，适合观察趋势刚启动或刚转弱的阶段。',
        read: '看短期 EXPMA 是否上穿长期 EXPMA，以及价格是否沿短期 EXPMA 推进。',
        trap: '灵敏意味着更容易被短线波动影响，最好与 MA60 或成交量一起确认。',
        option: {
          ...baseOption(),
          legend: { ...baseOption().legend, data: ['收盘价', 'EXPMA12', 'EXPMA50'] },
          series: [
            priceSeries(),
            { name: 'EXPMA12', type: 'line', data: ema(priceData.closes, 12), showSymbol: false, lineStyle: { color: '#38bdf8', width: 2 } },
            { name: 'EXPMA50', type: 'line', data: ema(priceData.closes, 50), showSymbol: false, lineStyle: { color: '#ef4444', width: 2 } },
          ],
        },
      },
    ],
    oscillator: [
      {
        id: 'kdj',
        code: 'KDJ',
        name: '随机指标',
        intro: 'KDJ 对价格高低位非常敏感，适合捕捉短线节奏。J 线最灵敏，K、D 线更稳。',
        read: '看 80 以上的高位钝化、20 以下的低位修复，以及 K 线上穿 D 线的节奏变化。',
        trap: '强趋势中 KDJ 会长时间钝化，看到超买就卖，容易提前下车。',
        option: {
          ...baseOption(),
          legend: { ...baseOption().legend, data: ['K', 'D', 'J'] },
          yAxis: { ...baseOption().yAxis, min: 0, max: 100 },
          series: [
            { name: 'K', type: 'line', data: k, showSymbol: false, lineStyle: { color: '#38bdf8', width: 2 } },
            { name: 'D', type: 'line', data: d, showSymbol: false, lineStyle: { color: '#f5b82e', width: 2 }, markLine: { symbol: 'none', data: [levelLine(80, '#ef4444'), levelLine(20, '#22c55e')] } },
            { name: 'J', type: 'line', data: j, showSymbol: false, lineStyle: { color: '#a78bfa', width: 1.6 } },
          ],
        },
      },
      {
        id: 'rsi',
        code: 'RSI',
        name: '相对强弱指标',
        intro: 'RSI 衡量上涨力量和下跌力量的相对强弱，常用于判断高低位和背离。',
        read: '看 70 以上是否过热、30 以下是否过冷，以及价格创新高时 RSI 是否不创新高。',
        trap: 'RSI 不是绝对买卖按钮，趋势很强时可以持续处在高位。',
        option: {
          ...baseOption(),
          legend: { ...baseOption().legend, data: ['RSI'] },
          yAxis: { ...baseOption().yAxis, min: 0, max: 100 },
          series: [
            { name: 'RSI', type: 'line', data: rsi, showSymbol: false, lineStyle: { color: '#f5b82e', width: 2.2 }, markLine: { symbol: 'none', data: [levelLine(70, '#ef4444'), levelLine(30, '#22c55e')] } },
          ],
        },
      },
      {
        id: 'wr',
        code: 'W&R',
        name: '威廉指标',
        intro: 'W&R 也叫威廉指标，用最近区间内的收盘位置判断价格是否接近高位或低位。',
        read: '通常 -20 附近代表强势高位，-80 附近代表弱势低位；更适合观察短线节奏。',
        trap: '指标越靠近极值，越说明行情强，不一定马上反转。',
        option: {
          ...baseOption(),
          legend: { ...baseOption().legend, data: ['W&R'] },
          yAxis: { ...baseOption().yAxis, min: -100, max: 0 },
          series: [
            { name: 'W&R', type: 'line', data: wr, showSymbol: false, lineStyle: { color: '#38bdf8', width: 2.2 }, markLine: { symbol: 'none', data: [levelLine(-20, '#ef4444'), levelLine(-80, '#22c55e')] } },
          ],
        },
      },
    ],
    'volume-fund': [
      {
        id: 'vol',
        code: 'VOL',
        name: '成交量',
        intro: 'VOL 是最直接的资金活跃度指标。价格上涨时放量，说明有人愿意用真金白银推动；下跌放量，则代表抛压真实存在。',
        read: '看放量突破、缩量回调、量价背离。上涨放量、回调缩量，是常见的健康结构。',
        trap: '单日天量不一定是好事，高位巨量可能是分歧和派发。',
        option: {
          ...baseOption(),
          legend: { ...baseOption().legend, data: ['收盘价', 'VOL'] },
          grid: [
            { left: '8%', right: '4%', top: '12%', height: '45%' },
            { left: '8%', right: '4%', top: '66%', height: '18%' },
          ],
          xAxis: [
            { ...baseOption().xAxis, axisLabel: { show: false } },
            { ...baseOption().xAxis, gridIndex: 1 },
          ],
          yAxis: [
            baseOption().yAxis,
            { ...baseOption().yAxis, gridIndex: 1, axisLabel: { color: palette.value.muted, fontSize: 10 } },
          ],
          series: [
            { ...priceSeries(), xAxisIndex: 0, yAxisIndex: 0 },
            {
              name: 'VOL',
              type: 'bar',
              xAxisIndex: 1,
              yAxisIndex: 1,
              data: priceData.volumes,
              itemStyle: {
                color: (p: any) => {
                  const item = priceData.ohlc[p.dataIndex]
                  if (!item) return 'rgba(148,163,184,0.55)'

                  const open = item[0] ?? 0
                  const close = item[1] ?? open

                  return close >= open ? 'rgba(239,68,68,0.68)' : 'rgba(34,197,94,0.68)'
                },
              },
            },
          ],
        },
      },
      {
        id: 'obv',
        code: 'OBV',
        name: '能量潮',
        intro: 'OBV 把上涨日成交量加上、下跌日成交量减掉，用累计能量观察资金是否持续流入。',
        read: '看 OBV 是否提前突破、是否与价格同向。价横盘而 OBV 上行，常代表资金悄悄吸筹。',
        trap: 'OBV 不适合精确择时，它更像资金方向的背景板。',
        option: {
          ...baseOption(),
          legend: { ...baseOption().legend, data: ['收盘价', 'OBV'] },
          series: [
            priceSeries(),
            { name: 'OBV', type: 'line', data: obvData(), yAxisIndex: 0, showSymbol: false, lineStyle: { color: '#38bdf8', width: 2 } },
          ],
        },
      },
      {
        id: 'dde',
        code: 'DDE',
        name: '大单动向',
        intro: 'DDE 关注大单净流入与净流出，常被用来观察主力资金是否参与。',
        read: '看连续红柱、净流入斜率，以及价格回调时资金是否仍然净流入。',
        trap: 'DDE 容易受统计口径影响，不能把一次大单流入直接理解成主力一定要拉升。',
        option: {
          ...baseOption(),
          legend: { ...baseOption().legend, data: ['DDE柱', 'DDE趋势'] },
          series: [
            { name: 'DDE柱', type: 'bar', data: dde, itemStyle: { color: (p: any) => p.value >= 0 ? 'rgba(239,68,68,0.7)' : 'rgba(34,197,94,0.7)' } },
            { name: 'DDE趋势', type: 'line', data: calcMA(dde, 6), showSymbol: false, lineStyle: { color: '#f5b82e', width: 2 } },
          ],
        },
      },
      {
        id: 'chip',
        code: '筹码',
        name: '筹码分布',
        intro: '筹码分布展示不同价格区间的持仓成本密集程度。筹码峰越集中，说明市场成本越一致。',
        read: '看筹码峰位置、上方套牢盘、下方获利盘。股价突破密集峰后，原压力区可能变成支撑区。',
        trap: '筹码分布是成本结构，不是短线买卖点；突破后还需要成交量确认。',
        zoom: false,
        option: {
          tooltip: {
            trigger: 'axis',
            backgroundColor: palette.value.bg,
            borderColor: '#334155',
            textStyle: { color: palette.value.text, fontSize: 12 },
          },
          grid: { left: '18%', right: '8%', top: '10%', bottom: '12%' },
          xAxis: {
            type: 'value',
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { color: palette.value.muted, fontSize: 11 },
            splitLine: { lineStyle: { color: palette.value.grid } },
          },
          yAxis: {
            type: 'category',
            data: ['42-44', '44-46', '46-48', '48-50', '50-52', '52-54', '54-56', '56-58', '58-60'],
            axisLine: { lineStyle: { color: '#334155' } },
            axisTick: { show: false },
            axisLabel: { color: palette.value.muted, fontSize: 11 },
          },
          series: [
            {
              name: '筹码占比',
              type: 'bar',
              data: [8, 14, 22, 31, 45, 36, 21, 12, 7],
              itemStyle: { color: '#f5b82e' },
              label: { show: true, position: 'right', color: palette.value.muted, formatter: '{c}%' },
            },
          ],
        },
      },
    ],
    assist: [
      {
        id: 'sar',
        code: 'SAR',
        name: '抛物线转向',
        intro: 'SAR 用点位跟踪趋势，当点位从价格下方翻到上方，代表趋势可能转弱；从上方翻到下方，代表趋势可能转强。',
        read: '看 SAR 点位与价格的位置切换，适合做移动止损和趋势跟随。',
        trap: '震荡行情中 SAR 会频繁翻转，容易产生连续小亏。',
        option: {
          ...baseOption(),
          legend: { ...baseOption().legend, data: ['收盘价', 'SAR'] },
          series: [
            priceSeries(),
            { name: 'SAR', type: 'scatter', data: sarData(), symbolSize: 7, itemStyle: { color: '#f5b82e' } },
          ],
        },
      },
      {
        id: 'cci',
        code: 'CCI',
        name: '顺势指标',
        intro: 'CCI 衡量价格偏离常态区间的程度，适合识别强势突破和极端回撤。',
        read: '看 +100 和 -100。上穿 +100 说明强势可能启动，下破 -100 说明弱势加速。',
        trap: 'CCI 波动大，不能只看一次穿越，最好结合趋势方向和成交量确认。',
        option: {
          ...baseOption(),
          legend: { ...baseOption().legend, data: ['CCI'] },
          yAxis: { ...baseOption().yAxis, min: -220, max: 220 },
          series: [
            { name: 'CCI', type: 'line', data: cci, showSymbol: false, lineStyle: { color: '#38bdf8', width: 2.2 }, markLine: { symbol: 'none', data: [levelLine(100, '#ef4444'), levelLine(-100, '#22c55e')] } },
          ],
        },
      },
    ],
  }
})
</script>

<style scoped>
.indicators-page {
  max-width: 920px;
}

.indicator-map {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin: 28px 0 36px;
}

.map-card {
  display: flex;
  gap: 16px;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}

.map-index,
.section-heading span,
.indicator-code {
  color: var(--vp-c-brand-1);
  font-weight: 800;
  letter-spacing: 0;
}

.map-index {
  font-size: 28px;
  line-height: 1;
}

.map-card h2 {
  margin: 0 0 8px;
  font-size: 18px;
}

.map-card p,
.section-heading p,
.indicator-copy p,
.indicator-copy dd {
  color: var(--vp-c-text-2);
  line-height: 1.8;
}

.indicator-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.indicator-tags span {
  padding: 4px 10px;
  border-radius: 6px;
  background: rgba(245, 184, 46, 0.1);
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 700;
}

.indicator-section {
  margin-top: 44px;
}

.section-heading {
  display: flex;
  gap: 18px;
  align-items: flex-start;
  margin-bottom: 18px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.section-heading span {
  font-size: 32px;
  line-height: 1;
}

.section-heading h2 {
  margin: 0 0 8px;
}

.indicator-card {
  display: grid;
  grid-template-columns: minmax(260px, 0.9fr) minmax(360px, 1.35fr);
  gap: 22px;
  align-items: stretch;
  margin: 18px 0 26px;
  padding: 22px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: linear-gradient(180deg, rgba(148, 163, 184, 0.06), rgba(148, 163, 184, 0.02));
}

.indicator-title-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 10px;
}

.indicator-title-row h3 {
  margin: 0;
  font-size: 21px;
}

.indicator-code {
  min-width: 58px;
  padding: 4px 8px;
  border: 1px solid rgba(245, 184, 46, 0.35);
  border-radius: 6px;
  text-align: center;
  font-size: 13px;
}

.indicator-copy dl {
  display: grid;
  gap: 12px;
  margin: 18px 0 0;
}

.indicator-copy dt {
  margin-bottom: 4px;
  color: var(--vp-c-text-1);
  font-weight: 700;
}

.indicator-copy dd {
  margin: 0;
}

.indicator-chart {
  min-width: 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-alt);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.04);
}

.dark .indicator-chart {
  background: rgba(2, 6, 23, 0.18);
  box-shadow: none;
}

@media (max-width: 900px) {
  .indicator-map,
  .indicator-card {
    grid-template-columns: 1fr;
  }

  .indicator-card {
    padding: 18px;
  }
}
</style>
