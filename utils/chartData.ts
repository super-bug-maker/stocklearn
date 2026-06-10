/**
 * 股票图表数据生成工具
 *
 * 配色规则：国内 A 股市场 — 红涨绿跌
 * 红色 #ef4444 = 上涨（阳线，收盘 > 开盘）
 * 绿色 #22c55e = 下跌（阴线，收盘 < 开盘）
 */

export interface OHLCData {
  dates: string[]
  ohlc: number[][]
  volumes: number[]
}

/**
 * 生成模拟 OHLC 数据
 */
export function generateOHLC(count = 100, basePrice = 100, volatility = 2): OHLCData {
  const dates: string[] = []
  const ohlc: number[][] = []
  const volumes: number[] = []
  const now = new Date()

  for (let i = 0; i < count; i++) {
    const d = new Date(now)
    d.setDate(d.getDate() - (count - i))
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    dates.push(dateStr)

    const change = (Math.random() - 0.48) * volatility
    const open = basePrice
    const close = open + change * (Math.random() > 0.3 ? 1 : -1.2)
    const high = Math.max(open, close) + Math.random() * volatility * 0.6
    const low = Math.min(open, close) - Math.random() * volatility * 0.6
    ohlc.push([+open.toFixed(2), +close.toFixed(2), +high.toFixed(2), +low.toFixed(2)])
    volumes.push(Math.floor(Math.random() * 5000000 + 1500000))
    basePrice = +close.toFixed(2)
  }

  return { dates, ohlc, volumes }
}

/** K线图通用轴配置 */
export function commonAxis(dates: string[]) {
  return {
    xAxis: {
      type: 'category' as const,
      data: dates,
      axisLine: { lineStyle: { color: '#334155' } },
      axisTick: { show: false },
      axisLabel: { color: '#64748b', fontSize: 10, formatter: (v: string) => v.slice(5) },
      splitLine: { show: false },
    },
    yAxis: {
      scale: true,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: '#1e293b' } },
      axisLabel: { color: '#64748b', fontSize: 11 },
    },
  }
}

/** K线图 series（红涨绿跌） */
export function candlestickSeries(data: number[][]) {
  return {
    type: 'candlestick' as const,
    data,
    itemStyle: {
      color: '#ef4444',
      color0: '#22c55e',
      borderColor: '#ef4444',
      borderColor0: '#22c55e',
    },
  }
}

/** 成交量柱状图 series（红涨绿跌） */
export function volumeBarSeries(volumes: number[], ohlc: number[][]) {
  return {
    type: 'bar' as const,
    data: volumes,
    itemStyle: {
      color: (params: any) => {
        const item = ohlc[params.dataIndex]
        return item[1] >= item[0] ? 'rgba(239,68,68,0.6)' : 'rgba(34,197,94,0.6)'
      },
    },
  }
}

/** MACD 柱状图 series */
export function macdBarSeries(macdBar: number[]) {
  return {
    type: 'bar' as const,
    data: macdBar,
    itemStyle: {
      color: (params: any) =>
        params.value >= 0 ? 'rgba(239,68,68,0.6)' : 'rgba(34,197,94,0.6)',
    },
  }
}

/** 生成 MACD 模拟数据 */
export function generateMACD(count = 120) {
  const dates: string[] = []
  const dif: number[] = []
  const dea: number[] = []
  const macdBar: number[] = []
  let difVal = 0
  let deaVal = 0
  const now = new Date()

  for (let i = 0; i < count; i++) {
    const d = new Date(now)
    d.setDate(d.getDate() - (count - i))
    dates.push(d.toISOString().split('T')[0])
    difVal = difVal * 0.9 + (Math.random() - 0.48) * 0.8
    deaVal = deaVal * 0.92 + difVal * 0.08
    const bar = (difVal - deaVal) * 2
    dif.push(+difVal.toFixed(3))
    dea.push(+deaVal.toFixed(3))
    macdBar.push(+bar.toFixed(3))
  }

  return { dates, dif, dea, macdBar }
}

/** 生成 RSI 模拟数据 */
export function generateRSI(count = 120) {
  const dates: string[] = []
  const rsi: number[] = []
  let val = 50
  const now = new Date()

  for (let i = 0; i < count; i++) {
    const d = new Date(now)
    d.setDate(d.getDate() - (count - i))
    dates.push(d.toISOString().split('T')[0])
    val = val + (Math.random() - 0.5) * 4
    val = Math.max(10, Math.min(90, val))
    rsi.push(+val.toFixed(1))
  }

  return { dates, rsi }
}

/** 生成 KDJ 模拟数据 */
export function generateKDJ(count = 120) {
  const dates: string[] = []
  const k: number[] = []
  const d: number[] = []
  const j: number[] = []
  let kVal = 50
  let dVal = 50
  const now = new Date()

  for (let i = 0; i < count; i++) {
    const dt = new Date(now)
    dt.setDate(dt.getDate() - (count - i))
    dates.push(dt.toISOString().split('T')[0])
    kVal = kVal + (Math.random() - 0.5) * 5
    kVal = Math.max(5, Math.min(95, kVal))
    dVal = dVal * 0.85 + kVal * 0.15
    const jVal = 3 * kVal - 2 * dVal
    k.push(+kVal.toFixed(1))
    d.push(+dVal.toFixed(1))
    j.push(+jVal.toFixed(1))
  }

  return { dates, k, d, j }
}

/** 计算移动平均线，数据不足时使用已有数据计算部分均值，确保线与K线等长 */
export function calcMA(prices: number[], period: number): number[] {
  const result: number[] = []
  for (let i = 0; i < prices.length; i++) {
    const start = Math.max(0, i - period + 1)
    const count = i - start + 1
    let sum = 0
    for (let j = start; j <= i; j++) sum += prices[j]
    result.push(+(sum / count).toFixed(2))
  }
  return result
}

/** 计算布林带 */
export function calcBoll(prices: number[], period = 20, multiplier = 2) {
  const ma: (number | string)[] = []
  const upper: (number | string)[] = []
  const lower: (number | string)[] = []

  for (let i = 0; i < prices.length; i++) {
    if (i < period - 1) { ma.push('-'); upper.push('-'); lower.push('-'); continue }
    let sum = 0
    for (let j = i - period + 1; j <= i; j++) sum += prices[j]
    const avg = sum / period
    let variance = 0
    for (let j = i - period + 1; j <= i; j++) variance += Math.pow(prices[j] - avg, 2)
    const std = Math.sqrt(variance / period)
    ma.push(+avg.toFixed(2))
    upper.push(+(avg + multiplier * std).toFixed(2))
    lower.push(+(avg - multiplier * std).toFixed(2))
  }

  return { ma, upper, lower }
}
