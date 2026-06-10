<template>
  <div class="practice-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">交易复盘体系 —— 高手和散户的真正分水岭</h1>
    <p class="page-intro">
      复盘不是写日记，也不是亏了以后骂自己。复盘是把每一笔交易变成经验，把错误变成规则，把偶然盈利和真正能力区分开。不会复盘的人，亏了不知道错在哪，赚了也不知道对在哪。
    </p>

    <ECharts :option="reviewChartOption" :height="420" :min-height="360" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>同样是做 30 笔交易，有复盘的人会逐步减少重复错误；不复盘的人很容易在同一个坑里反复摔。交易能力不是突然开窍，而是靠复盘一点点修出来。</p>
    </div>

    <h2 id="why">一、为什么复盘是盈利的核心</h2>
    <p>市场每天都在变，但你的错误往往很固定：追高、扛单、乱加仓、止盈太贪、止损太慢。复盘就是把这些重复错误找出来，然后给它们立规矩。</p>

    <div class="logic-grid">
      <div class="logic-card">
        <span class="logic-num">01</span>
        <h3>看清真实水平</h3>
        <p>赚钱不一定是能力，亏钱也不一定全是错。复盘能分清判断、执行和运气。</p>
      </div>
      <div class="logic-card">
        <span class="logic-num">02</span>
        <h3>减少重复犯错</h3>
        <p>同一个错误连续出现三次，就必须变成硬规则，不能继续靠自觉。</p>
      </div>
      <div class="logic-card">
        <span class="logic-num">03</span>
        <h3>沉淀交易系统</h3>
        <p>你的系统不是想出来的，是从一笔笔交易里筛出来、改出来的。</p>
      </div>
    </div>

    <h2 id="template">二、标准复盘模板：买入理由、盈亏总结、纪律检查</h2>
    <p>新手复盘不要写太复杂，能坚持最重要。每笔交易结束后，按下面模板记录，哪怕只写 5 分钟，也比完全不写强。</p>

    <div class="template-box">
      <h3>单笔交易复盘模板</h3>
      <table>
        <tbody>
          <tr>
            <td><strong>买入理由</strong></td>
            <td>我为什么买？是低吸、趋势、波段，还是临时冲动？</td>
          </tr>
          <tr>
            <td><strong>卖出理由</strong></td>
            <td>我为什么卖？止损、止盈、逻辑变坏，还是情绪害怕？</td>
          </tr>
          <tr>
            <td><strong>盈亏总结</strong></td>
            <td>这笔钱是按计划赚/亏的，还是靠运气或情绪造成的？</td>
          </tr>
          <tr>
            <td><strong>纪律检查</strong></td>
            <td>仓位、止损、止盈、加仓，有没有违反事前计划？</td>
          </tr>
          <tr>
            <td><strong>下次规则</strong></td>
            <td>下次遇到同类情况，我要保留什么动作，禁止什么动作？</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2 id="cycle">三、每周迭代、每月复盘、季度总结</h2>
    <p>单笔复盘解决“一次交易”的问题，周期复盘解决“整套系统”的问题。高手不是从不犯错，而是犯错后迭代得快。</p>

    <ECharts :option="cycleChartOption" :height="380" :min-height="330" />

    <div class="cycle-grid">
      <div class="cycle-card">
        <h3>每周迭代</h3>
        <p>统计本周胜率、盈亏比、最大亏损和纪律违规次数，找出最该改的一个问题。</p>
      </div>
      <div class="cycle-card">
        <h3>每月复盘</h3>
        <p>看哪些模式赚钱，哪些模式亏钱。赚钱模式保留，亏钱模式暂停或降仓。</p>
      </div>
      <div class="cycle-card">
        <h3>季度总结</h3>
        <p>评估自己是否适合当前风格，是否需要调整仓位上限、交易频率和选股范围。</p>
      </div>
    </div>

    <div class="callout-warning">
      <strong>复盘必须看纪律，不只看盈亏</strong>
      <p>一笔交易赚了钱，但如果是满仓乱追、没设止损，它仍然是坏交易。坏动作偶尔赚钱，最容易把人带进大坑。</p>
    </div>

    <div class="summary-box">
      <p><strong>这一节记一句话：</strong>交易水平不是靠感觉提高的，是靠记录、复盘、修正规则一点点磨出来的。</p>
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

const outlineData = [
  { id: 'title', title: '交易复盘体系', level: 1 },
  { id: 'why', title: '复盘为何重要', level: 2 },
  { id: 'template', title: '标准复盘模板', level: 2 },
  { id: 'cycle', title: '周期复盘', level: 2 },
]

function chartBase() {
  return {
    textColor: isDark.value ? '#cbd5e1' : '#334155',
    muted: isDark.value ? '#64748b' : '#94a3b8',
    gridColor: isDark.value ? '#1e293b' : '#e2e8f0',
    bg: isDark.value ? 'rgba(15,23,42,0.96)' : 'rgba(255,255,255,0.96)',
  }
}

const reviewChartOption = computed(() => {
  const { textColor, muted, gridColor, bg } = chartBase()

  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any[]) => {
        const lines = params.map(item => `${item.marker}${item.seriesName}: ${item.value}次`)
        return [params[0]?.axisValue ?? '', ...lines].join('<br/>')
      },
    },
    legend: {
      data: ['不复盘', '坚持复盘'],
      top: 4,
      textStyle: { color: muted, fontSize: 11 },
    },
    grid: { left: '8%', right: '4%', top: '16%', bottom: '12%' },
    xAxis: {
      type: 'category',
      data: ['第1周', '第2周', '第3周', '第4周', '第5周', '第6周'],
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#334155' } },
      axisLabel: { color: muted, fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: gridColor } },
      axisLabel: { color: muted, fontSize: 11 },
    },
    series: [
      {
        name: '不复盘',
        type: 'line',
        data: [6, 7, 6, 8, 7, 8],
        smooth: true,
        symbolSize: 7,
        lineStyle: { color: '#22c55e', width: 3 },
        itemStyle: { color: '#22c55e' },
      },
      {
        name: '坚持复盘',
        type: 'line',
        data: [6, 5, 4, 3, 2, 2],
        smooth: true,
        symbolSize: 7,
        lineStyle: { color: '#f5b82e', width: 3 },
        itemStyle: { color: '#f5b82e' },
      },
    ],
  }
})

const cycleChartOption = computed(() => {
  const { textColor, muted, bg } = chartBase()

  return {
    tooltip: {
      trigger: 'item',
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    series: [
      {
        type: 'graph',
        layout: 'none',
        roam: false,
        symbolSize: 88,
        label: { show: true, color: textColor, fontSize: 12, formatter: '{b}' },
        edgeSymbol: ['none', 'arrow'],
        edgeSymbolSize: [0, 10],
        lineStyle: { color: muted, width: 2, curveness: 0.18 },
        data: [
          { name: '单笔记录', x: 120, y: 170, itemStyle: { color: '#38bdf8' } },
          { name: '每周迭代', x: 320, y: 80, itemStyle: { color: '#f5b82e' } },
          { name: '每月复盘', x: 520, y: 170, itemStyle: { color: '#ef4444' } },
          { name: '季度总结', x: 320, y: 280, itemStyle: { color: '#8b5cf6' } },
        ],
        links: [
          { source: '单笔记录', target: '每周迭代' },
          { source: '每周迭代', target: '每月复盘' },
          { source: '每月复盘', target: '季度总结' },
          { source: '季度总结', target: '单笔记录' },
        ],
      },
    ],
  }
})
</script>

<style scoped>
.practice-page { max-width: 880px; }
.page-intro { font-size: 1.05rem; line-height: 1.9; color: var(--vp-c-text-2); margin-bottom: 2rem; }
h2 { font-size: 1.5rem; font-weight: 700; margin-top: 2.5rem; margin-bottom: 0.75rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--vp-c-border); }
h3 { font-size: 1.08rem; font-weight: 700; margin: 0 0 0.5rem; }
p { line-height: 1.85; color: var(--vp-c-text-2); margin-bottom: 1rem; }
.logic-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin: 1.25rem 0; }
.logic-card,
.template-box,
.cycle-card,
.summary-box { background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-border); border-radius: 10px; padding: 1.25rem 1.5rem; }
.logic-num { display: block; color: var(--vp-c-brand-1); font-size: 0.85rem; font-weight: 800; margin-bottom: 0.4rem; }
.logic-card p,
.cycle-card p,
.summary-box p { margin: 0; }
.template-box { border-left: 3px solid var(--vp-c-brand-1); }
.cycle-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin: 1.25rem 0; }
.cycle-card { border-left: 3px solid #f5b82e; }
.summary-box { border: 2px solid var(--vp-c-brand-1); margin-top: 1.5rem; }
@media (max-width: 760px) {
  .logic-grid,
  .cycle-grid { grid-template-columns: 1fr; }
}
</style>
