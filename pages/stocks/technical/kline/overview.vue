<template>
  <div class="overview-page">
    <PageOutline :data="outlineData" />

    <h1 id="what-is-kline">什么是 K 线图</h1>
    <p>K 线图（Candlestick Chart）是技术分析领域最基础、最核心的工具。它用一根根"蜡烛"般的图形，将一段时间内的价格波动浓缩为四个关键价格，让交易者一眼就能看清多空双方的力量对比。几乎所有技术指标——MACD、RSI、布林带——都以 K 线数据为基础来计算。</p>

    <ECharts :option="option" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>上方的 K 线图模拟了一只股票两周（10个交易日）的走势，涵盖多种典型 K 线形态：第一周经历<span style="color:#ef4444;font-weight:bold">普通阳线</span>→<span style="color:#ef4444;font-weight:bold">一字涨停</span>→<span style="color:#22c55e;font-weight:bold">高位十字星</span>→<span style="color:#22c55e;font-weight:bold">跌停</span>→<span style="color:#ef4444;font-weight:bold">锤子线</span>；第二周延续反弹后遭遇<span style="color:#ef4444;font-weight:bold">长阳</span>→<span style="color:#22c55e;font-weight:bold">射击之星</span>→<span style="color:#22c55e;font-weight:bold">长阴吞没</span>→<span style="color:#22c55e;font-weight:bold">地量十字星</span>。将鼠标移到 K 线上可查看详细价格。</p>
    </div>

    <!-- K线的诞生 -->
    <h2 id="origin">K 线的诞生：从米市到金融市场</h2>

    <div class="p-6 rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] mb-8">
      <h3 class="text-lg font-bold mb-3 text-[var(--vp-c-text-1)]">本间宗久：K 线之父</h3>
      <p class="text-[var(--vp-c-text-2)] leading-relaxed">
        K 线的发明者是<strong class="text-[var(--vp-c-text-1)]">本间宗久（ほんま むねひさ，1724-1803）</strong>，日本江户时代一位传奇的大米商人。他出生于日本酒田港（今山形县酒田市）的富商家庭，从小便展现出对市场价格的敏锐直觉。
      </p>
      <p class="text-[var(--vp-c-text-2)] leading-relaxed mt-3">
        18 世纪的日本，大米不仅是粮食，更是<strong class="text-[var(--vp-c-text-1)]">硬通货</strong>——武士的俸禄用大米支付，税收也以大米结算。当时大阪的堂岛大米会所（堂島米会所）成为了世界上最早的期货交易市场之一。本间宗久在这里运用他独创的"蜡烛图"记录每日米价的波动，并以此为基础分析市场情绪、预测价格走向，最终积累了巨额财富。
      </p>
    </div>

    <!-- 发展历程 -->
    <h2 id="development">发展历程</h2>

    <div class="relative border-l-2 border-[var(--vp-c-divider)] ml-3 space-y-8 mb-10">
      <div v-for="(item, i) in timeline" :key="i" class="relative pl-8">
        <div class="absolute w-3 h-3 bg-[var(--vp-c-brand-1)] rounded-full -left-[7px] top-1.5" />
        <div class="p-5 rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)]">
          <span class="text-sm font-bold text-[var(--vp-c-brand-1)] mb-1 block">{{ item.era }}</span>
          <h3 class="text-lg font-bold mb-2 text-[var(--vp-c-text-1)]">{{ item.title }}</h3>
          <p class="text-[var(--vp-c-text-2)] text-sm leading-relaxed" v-html="item.desc" />
        </div>
      </div>
    </div>

    <!-- 蜡烛图名称的由来 -->
    <div class="p-5 rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] mb-8">
      <h3 class="font-bold mb-2 text-[var(--vp-c-text-1)]">为什么叫"蜡烛图"？</h3>
      <p class="text-[var(--vp-c-text-2)] text-sm leading-relaxed">
        日语中的"K 线"写作<strong class="text-[var(--vp-c-text-1)]">「罫線」</strong>（Keisen），"罫"意为格子、线条，指代图表上纵横交错的网格线。而英文名称 <strong class="text-[var(--vp-c-text-1)]">Candlestick Chart</strong> 则更形象——每根 K 线都像一根蜡烛，中间的矩形像蜡烛的身体（Body），上下伸出的细线像烛芯（Wick/Shadow）。这个名称最早由美国技术分析师史蒂夫·尼森（Steve Nison）在 1991 年出版的《日本蜡烛图技术》一书中向西方世界推广。
      </p>
    </div>

    <!-- 核心要素 -->
    <h2 id="anatomy">一根 K 线的核心四要素</h2>
    <p>每根 K 线，无论时间周期长短，都由以下四个价格构成。这四个价格反映了一段时间内多空双方的完整博弈过程。</p>

    <table>
      <thead>
        <tr>
          <th>要素</th>
          <th>英文</th>
          <th>市场含义</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>开盘价</strong></td>
          <td>Open</td>
          <td>该周期内第一笔成交价格，代表市场经过休整后的"起点"</td>
        </tr>
        <tr>
          <td><strong>收盘价</strong></td>
          <td>Close</td>
          <td>该周期内最后一笔成交价格，是<strong>多空博弈的最终结果</strong>，也是四个价格中最重要的一个</td>
        </tr>
        <tr>
          <td><strong>最高价</strong></td>
          <td>High</td>
          <td>该周期内买方力量所能推到的极限位置</td>
        </tr>
        <tr>
          <td><strong>最低价</strong></td>
          <td>Low</td>
          <td>该周期内卖方力量所能压到的极限位置</td>
        </tr>
      </tbody>
    </table>

    <!-- 实体与影线 -->
    <h2 id="body-shadow">实体与影线</h2>
    <p>理解了四个价格之后，K 线的图形结构就非常直观了：</p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div class="p-5 rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)]">
        <h3 class="font-bold mb-2 text-[var(--vp-c-text-1)]">实体（Body）</h3>
        <p class="text-[var(--vp-c-text-2)] text-sm leading-relaxed">
          开盘价与收盘价之间的矩形部分。实体越长，说明推动价格的一方力量越强；实体越短，说明多空分歧小或暂时均衡。实体颜色取决于收盘与开盘的关系——<span style="color:#ef4444;font-weight:bold">红色</span>表示收高（多方胜），<span style="color:#22c55e;font-weight:bold">绿色</span>表示收低（空方胜）。
        </p>
      </div>
      <div class="p-5 rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)]">
        <h3 class="font-bold mb-2 text-[var(--vp-c-text-1)]">影线（Shadow / Wick）</h3>
        <p class="text-[var(--vp-c-text-2)] text-sm leading-relaxed">
          实体上下两端延伸出的细线。<strong>上影线</strong>（实体顶端到最高价）长，说明上方抛压重——价格曾被推高但被打了回来。<strong>下影线</strong>（实体底端到最低价）长，说明下方支撑强——价格曾被压低但被拉了回来。影线揭示了价格在极端位置遭遇的反抗力量。
        </p>
      </div>
    </div>

    <!-- K线为什么有效 -->
    <h2 id="why-works">为什么 K 线分析至今仍然有效</h2>
    <p>K 线图的本质，是<strong>将市场参与者的集体情绪和行为图形化</strong>。恐惧、贪婪、犹豫、果断——这些人类心理在数百年间从未改变。当市场中成百上千人在同一价格区间做出相似的反应时，K 线上就会留下可识别的"痕迹"。</p>
    <p>这就是为什么 18 世纪本间宗久发明的蜡烛图，至今仍是全球每一位专业交易员屏幕上的标配。它不是预测未来的水晶球，而是一面映照市场心理的镜子。</p>

    <div class="callout-tip">
      <strong>接下来的学习路径</strong>
      <p>现在你已经理解了 K 线的基本构成和历史背景，接下来请继续学习<a href="/stocks/technical/kline/yinyang" class="text-[var(--vp-c-brand-1)] underline">阳线与阴线</a>，了解它们在实际交易中的不同含义。</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useDark } from '@vueuse/core'
import { commonAxis, candlestickSeries } from '~/utils/chartData'

const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: 'light',
})

const outlineData = [
  { id: 'what-is-kline', title: '什么是 K 线图', level: 1 },
  { id: 'origin', title: 'K 线的诞生', level: 2 },
  { id: 'development', title: '发展历程', level: 2 },
  { id: 'anatomy', title: 'K 线的核心四要素', level: 2 },
  { id: 'body-shadow', title: '实体与影线', level: 2 },
  { id: 'why-works', title: '为什么 K 线分析至今有效', level: 2 },
]

const timeline = [
  {
    era: '约 1750 年 · 日本江户时代',
    title: '本间宗久发明蜡烛图',
    desc: '在日本山形县酒田市，大米商人<strong>本间宗久</strong>开始用"蜡烛图"记录大阪堂岛大米市场的每日价格波动。他将开盘、收盘、最高、最低四个价格绘成图形，并总结了大量交易法则——这就是后来被称为<strong>"酒田五法"</strong>的经典战法。本间宗久凭借这套分析系统，在大米市场上取得了传奇般的成功，据说他连续 100 笔交易全部盈利。',
  },
  {
    era: '19 世纪末 · 日本',
    title: '从米市到股票市场',
    desc: '明治维新后，日本建立了现代化的证券交易所。原本用于大米期货交易的蜡烛图技术，被自然地带入了<strong>股票交易</strong>领域。日本交易者发现，驱动米价的供需关系与驱动股价的市场心理，在 K 线图上的表现惊人地相似。',
  },
  {
    era: '1989-1991 年 · 美国',
    title: '史蒂夫·尼森向西方世界引介蜡烛图',
    desc: '美国技术分析师<strong>史蒂夫·尼森（Steve Nison）</strong>在一次日本之行中接触到蜡烛图技术，被其直观和强大深深震撼。他随后出版了<strong>《日本蜡烛图技术》（Japanese Candlestick Charting Techniques）</strong>一书，系统性地将这套古老的东方分析工具介绍给西方金融界。这本书一经出版便成为经典，被誉为"蜡烛图技术的圣经"。',
  },
  {
    era: '1990 年代至今 · 全球',
    title: '成为全球金融市场的标准工具',
    desc: '随着计算机和互联网的普及，K 线图从手绘纸张进入了电子屏幕。如今，全球几乎所有交易软件、金融数据终端（如 Bloomberg、Wind、同花顺等）都以 K 线图作为<strong>默认的价格展示方式</strong>。从股票、期货、外汇到加密货币，K 线图无处不在。',
  },
  {
    era: '当代中国',
    title: '中国 A 股市场的红涨绿跌传统',
    desc: '中国股市沿用了亚洲市场的配色惯例——<strong style="color:#ef4444">红色代表上涨（阳线）</strong>，<strong style="color:#22c55e">绿色代表下跌（阴线）</strong>。这与欧美市场相反（欧美通常绿涨红跌），源于中国文化中红色象征喜庆与财富。A 股投资者常说的<strong>"红盘"</strong>就是指市场上涨，<strong>"绿盘"</strong>则是下跌。',
  },
]

// 模拟两周（10个交易日）的日K数据，展示多种典型K线形态
// ECharts K线数据格式：[开盘价, 收盘价, 最高价, 最低价]
const dates = [
  '2026-05-25', '2026-05-26', '2026-05-27', '2026-05-28', '2026-05-29',
  '2026-06-01', '2026-06-02', '2026-06-03', '2026-06-04', '2026-06-05',
]
const ohlc = [
  // === 第一周 ===
  // 周一：普通阳线 — 平开高走，实体饱满
  [20.00, 22.50, 23.00, 19.50],
  // 周二：一字涨停 — 开盘即封死涨停板（22.50 × 1.1 ≈ 24.75），全天无波动
  [24.75, 24.75, 24.75, 24.75],
  // 周三：高位十字星 — 涨停次日大幅震荡，多空激烈博弈
  [25.00, 24.90, 27.00, 23.00],
  // 周四：跌停 — 冲高后一路下挫至跌停板（24.90 × 0.9 ≈ 22.41）
  [25.50, 22.41, 26.00, 22.41],
  // 周五：锤子线 — 惯性低开后探底回升，长下影线表明下方承接力度强
  [22.00, 24.00, 24.50, 19.00],

  // === 第二周 ===
  // 周一：跳空高开阳线 — 延续上周五反弹，高开高走
  [25.00, 27.00, 27.20, 24.80],
  // 周二：长阳线 — 多头强势上攻，几乎光头光脚
  [27.00, 30.00, 30.20, 26.80],
  // 周三：射击之星 — 冲高回落，长上影线预示上方抛压沉重
  [30.20, 29.80, 33.00, 29.50],
  // 周四：长阴线（看跌吞没） — 高开低走，完全吞没前两日涨幅
  [30.00, 25.50, 30.50, 25.00],
  // 周五：地量十字星 — 全天窄幅震荡，多空暂时平衡，等待方向选择
  [25.50, 25.40, 26.50, 24.50],
]

const candlestickMap = {
  0: '普通阳线',
  1: '一字涨停',
  2: '高位十字星',
  3: '跌停',
  4: '锤子线',
  5: '跳空高开阳线',
  6: '长阳线',
  7: '射击之星',
  8: '长阴线（看跌吞没）',
  9: '地量十字星',
}

const option = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      // ECharts tooltip 传入 data 格式：[index, open, close, high, low]
      formatter: (params) => {
        const item = params[0]
        const d = item.data
        const label = candlestickMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '8%', right: '3%', top: '3%', bottom: '0%' },
    ...commonAxis(dates),
    series: [candlestickSeries(ohlc)],
  }
})
</script>
