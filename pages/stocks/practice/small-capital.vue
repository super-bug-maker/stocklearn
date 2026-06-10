<template>
  <div class="practice-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">小资金实盘落地策略 —— 用最小代价训练真实能力</h1>
    <p class="page-intro">
      从模拟盘到实盘，最大的变化不是行情，而是心态。真钱一进场，人会更怕亏、更想赢、更容易变形。所以新手实盘要小资金、低频率、固定模式，先练稳定动作，不追求一夜暴富。
    </p>

    <ECharts :option="capitalChartOption" :height="420" :min-height="360" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>小资金实盘的重点是“可承受”。资金越大，情绪压力越大；压力超过你的经验，动作就容易走形。先用小钱练真本事，才是普通人的正路。</p>
    </div>

    <h2 id="capital-standard">一、新手实盘资金标准</h2>
    <p>刚开始实盘，不建议把全部积蓄拿进来。新手的第一笔实盘资金，应该是亏了也不会影响生活、不会影响睡眠、不会急着翻本的钱。</p>

    <div class="rule-grid">
      <div class="rule-card">
        <span class="rule-num">起步</span>
        <h3>5,000 - 20,000 元</h3>
        <p>足够感受真实波动，又不会因为单笔亏损把心态打崩。</p>
      </div>
      <div class="rule-card">
        <span class="rule-num">上限</span>
        <h3>不超过闲钱 20%</h3>
        <p>别一开始就把生活压力搬进股市，压力会让人乱操作。</p>
      </div>
      <div class="rule-card">
        <span class="rule-num">目标</span>
        <h3>先稳定 3 个月</h3>
        <p>不是先赚多少，而是先证明自己能按规则交易。</p>
      </div>
    </div>

    <h2 id="modes">二、新手专属交易模式：低吸、趋势、波段</h2>
    <p>新手不要什么机会都做。最好先固定 1 - 2 种模式，把买点、卖点、止损和仓位都标准化。</p>

    <table>
      <thead>
        <tr>
          <th>模式</th>
          <th>适合场景</th>
          <th>大白话</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>低吸</strong></td>
          <td>好股票回调到支撑位附近。</td>
          <td>不是见跌就买，而是跌到计划位置才试。</td>
        </tr>
        <tr>
          <td><strong>趋势</strong></td>
          <td>均线多头、量价配合、板块走强。</td>
          <td>不猜最低点，等它真的走强再跟。</td>
        </tr>
        <tr>
          <td><strong>波段</strong></td>
          <td>震荡上行，价格在区间里反复运行。</td>
          <td>靠近支撑买一部分，靠近压力卖一部分。</td>
        </tr>
      </tbody>
    </table>

    <ECharts :option="modeChartOption" :height="380" :min-height="330" />

    <h2 id="workflow">三、每日、每周交易流程标准化</h2>
    <p>实盘想稳定，不能每天临时起意。每天做什么、每周检查什么，都要固定下来。流程固定以后，情绪才不容易接管账户。</p>

    <div class="workflow-grid">
      <div class="workflow-card">
        <h3>每日流程</h3>
        <ol>
          <li>盘前看大盘环境和持仓风险。</li>
          <li>只处理自选股，不临时追陌生票。</li>
          <li>盘中按计划买卖，不频繁改主意。</li>
          <li>收盘记录买卖原因和执行情况。</li>
        </ol>
      </div>
      <div class="workflow-card">
        <h3>每周流程</h3>
        <ol>
          <li>统计本周交易胜率和盈亏比。</li>
          <li>检查有没有破坏纪律的交易。</li>
          <li>更新自选股，删除逻辑变坏的票。</li>
          <li>为下周写好 3 - 5 个重点计划。</li>
        </ol>
      </div>
    </div>

    <div class="callout-warning">
      <strong>小资金也要认真</strong>
      <p>小钱练的是大钱时的动作。如果小资金阶段就乱买乱卖，资金变大后问题只会更贵。</p>
    </div>

    <div class="summary-box">
      <p><strong>这一节记一句话：</strong>小资金实盘不是为了快速发财，而是用真实压力训练稳定执行。</p>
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
  { id: 'title', title: '小资金实盘策略', level: 1 },
  { id: 'capital-standard', title: '资金标准', level: 2 },
  { id: 'modes', title: '三种交易模式', level: 2 },
  { id: 'workflow', title: '流程标准化', level: 2 },
]

function chartBase() {
  return {
    textColor: isDark.value ? '#cbd5e1' : '#334155',
    muted: isDark.value ? '#64748b' : '#94a3b8',
    gridColor: isDark.value ? '#1e293b' : '#e2e8f0',
    bg: isDark.value ? 'rgba(15,23,42,0.96)' : 'rgba(255,255,255,0.96)',
  }
}

const capitalChartOption = computed(() => {
  const { textColor, bg } = chartBase()

  return {
    tooltip: {
      trigger: 'item',
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: '{b}: {c}%',
    },
    series: [
      {
        type: 'pie',
        radius: ['42%', '70%'],
        center: ['50%', '52%'],
        label: { color: textColor, formatter: '{b}\n{c}%' },
        labelLine: { lineStyle: { color: isDark.value ? '#475569' : '#cbd5e1' } },
        data: [
          { value: 60, name: '生活备用金', itemStyle: { color: isDark.value ? '#334155' : '#cbd5e1' } },
          { value: 20, name: '低风险储备', itemStyle: { color: '#38bdf8' } },
          { value: 15, name: '小资金实盘', itemStyle: { color: '#f5b82e' } },
          { value: 5, name: '学习工具', itemStyle: { color: '#8b5cf6' } },
        ],
      },
    ],
  }
})

const modeChartOption = computed(() => {
  const { textColor, bg } = chartBase()

  return {
    tooltip: {
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    radar: {
      radius: '62%',
      center: ['50%', '55%'],
      indicator: [
        { name: '难度低', max: 100 },
        { name: '纪律要求', max: 100 },
        { name: '持仓耐心', max: 100 },
        { name: '止损清晰', max: 100 },
        { name: '适合新手', max: 100 },
      ],
      axisName: { color: textColor, fontSize: 12 },
      splitLine: { lineStyle: { color: isDark.value ? '#1e293b' : '#e2e8f0' } },
      splitArea: { areaStyle: { color: ['rgba(148,163,184,0.03)', 'rgba(148,163,184,0.08)'] } },
      axisLine: { lineStyle: { color: isDark.value ? '#334155' : '#cbd5e1' } },
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: [76, 82, 68, 86, 80],
            name: '低吸',
            areaStyle: { color: 'rgba(245,184,46,0.13)' },
            lineStyle: { color: '#f5b82e', width: 2.4 },
            itemStyle: { color: '#f5b82e' },
          },
          {
            value: [62, 88, 82, 72, 76],
            name: '趋势',
            areaStyle: { color: 'rgba(239,68,68,0.11)' },
            lineStyle: { color: '#ef4444', width: 2.4 },
            itemStyle: { color: '#ef4444' },
          },
          {
            value: [70, 78, 76, 80, 82],
            name: '波段',
            areaStyle: { color: 'rgba(56,189,248,0.12)' },
            lineStyle: { color: '#38bdf8', width: 2.4 },
            itemStyle: { color: '#38bdf8' },
          },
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
ol { padding-left: 1.2rem; line-height: 1.8; color: var(--vp-c-text-2); }
li { margin-bottom: 0.35rem; }
.rule-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin: 1.25rem 0; }
.rule-card,
.workflow-card,
.summary-box { background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-border); border-radius: 10px; padding: 1.25rem 1.5rem; }
.rule-num { display: inline-flex; margin-bottom: 0.65rem; padding: 0.18rem 0.55rem; border-radius: 6px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-size: 0.78rem; font-weight: 800; }
.rule-card p,
.summary-box p { margin: 0; }
.workflow-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1.25rem 0; }
.workflow-card { border-left: 3px solid var(--vp-c-brand-1); }
.summary-box { border: 2px solid var(--vp-c-brand-1); margin-top: 1.5rem; }
@media (max-width: 760px) {
  .rule-grid,
  .workflow-grid { grid-template-columns: 1fr; }
}
</style>
