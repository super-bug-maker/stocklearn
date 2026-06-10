<template>
  <div class="risk-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">仓位管理体系 —— 买多少，比买什么更重要</h1>
    <p class="page-intro">
      仓位管理就是回答一个问题：这次看错了，我最多能亏多少？新手不要追求“全仓吃大肉”，而要先学会把每一笔交易放进一个能长期运行的框架里。
    </p>

    <ECharts :option="positionChartOption" :height="430" :min-height="370" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>牛市可以积极一点，震荡市要留余地，熊市重点是保护本金。仓位不是固定不变的情绪按钮，而是根据市场环境调整的刹车和油门。</p>
    </div>

    <h2 id="split">一、分仓原则：绝不单票重仓</h2>
    <p>单票重仓最可怕的地方，不是涨的时候赚得多，而是跌的时候你会失去理性。普通人没有信息优势，也很难提前知道公司是否会暴雷，所以一定要分仓。</p>

    <div class="rule-grid">
      <div class="rule-card">
        <span class="rule-num">稳健</span>
        <h3>单票 10% - 15%</h3>
        <p>适合大多数新手。就算一只股票亏 8%，对总账户影响也比较可控。</p>
      </div>
      <div class="rule-card">
        <span class="rule-num">上限</span>
        <h3>单票不超过 20%</h3>
        <p>除非你非常熟悉公司和行业，否则别让一只股票决定整个账户命运。</p>
      </div>
      <div class="rule-card">
        <span class="rule-num">禁区</span>
        <h3>别一把梭哈</h3>
        <p>满仓单票不是勇敢，是把风险交给运气。新手最先戒掉的就是梭哈。</p>
      </div>
    </div>

    <h2 id="market">二、大盘环境仓位策略：牛市、震荡市、熊市</h2>
    <p>仓位要看大环境。大盘向上时，赚钱容错率高；大盘震荡时，很多突破是假动作；大盘明显走弱时，最好的操作往往是少动。</p>

    <table>
      <thead>
        <tr>
          <th>市场环境</th>
          <th>总仓位参考</th>
          <th>操作重点</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>牛市</strong></td>
          <td>60% - 80%</td>
          <td>顺势做强势板块，但仍然分批买、分批卖。</td>
        </tr>
        <tr>
          <td><strong>震荡市</strong></td>
          <td>30% - 50%</td>
          <td>降低预期，见好就收，别把短线机会做成长线套牢。</td>
        </tr>
        <tr>
          <td><strong>熊市</strong></td>
          <td>0% - 30%</td>
          <td>保本金、练观察、等右侧信号，不急着证明自己。</td>
        </tr>
      </tbody>
    </table>

    <h2 id="starter">三、新手固定仓位模型：零基础可以直接套用</h2>
    <p>如果你刚开始，不建议每天根据感觉改仓位。先用固定模型，把动作标准化，少犯大错。</p>

    <div class="model-box">
      <h3>10 万元账户示例</h3>
      <ul>
        <li><strong>最多持有 4 - 6 只股票：</strong>太少风险集中，太多看不过来。</li>
        <li><strong>单票首次买入 10%：</strong>先试错，不急着重仓。</li>
        <li><strong>走势验证后再加 5%：</strong>只有赚钱且逻辑没变，才考虑加仓。</li>
        <li><strong>账户永远留 30% 现金：</strong>不管多看好，都留后手。</li>
      </ul>
    </div>

    <ECharts :option="starterChartOption" :height="360" :min-height="320" />

    <div class="callout-warning">
      <strong>加仓只能加给正确</strong>
      <p>不要因为亏了就加仓摊薄成本。新手加仓必须满足两个条件：买入逻辑还在，账户已经证明这笔交易方向大致正确。</p>
    </div>

    <div class="summary-box">
      <p><strong>这一节记一句话：</strong>仓位是账户的安全带。会分仓、会留现金，很多大亏一开始就被挡住了。</p>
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
  { id: 'title', title: '仓位管理体系', level: 1 },
  { id: 'split', title: '分仓原则', level: 2 },
  { id: 'market', title: '大盘环境仓位', level: 2 },
  { id: 'starter', title: '新手固定模型', level: 2 },
]

function chartBase() {
  return {
    textColor: isDark.value ? '#cbd5e1' : '#334155',
    muted: isDark.value ? '#64748b' : '#94a3b8',
    gridColor: isDark.value ? '#1e293b' : '#e2e8f0',
    bg: isDark.value ? 'rgba(15,23,42,0.96)' : 'rgba(255,255,255,0.96)',
  }
}

const positionChartOption = computed(() => {
  const { textColor, muted, gridColor, bg } = chartBase()

  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any[]) => {
        const name = params[0]?.axisValue ?? ''
        const lines = params.map(item => `${item.marker}${item.seriesName}: ${item.value}%`)
        return [name, ...lines].join('<br/>')
      },
    },
    legend: {
      data: ['股票仓位', '现金仓位'],
      top: 4,
      textStyle: { color: muted, fontSize: 11 },
    },
    grid: { left: '8%', right: '4%', top: '16%', bottom: '12%' },
    xAxis: {
      type: 'category',
      data: ['牛市', '震荡市', '熊市'],
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#334155' } },
      axisLabel: { color: muted, fontSize: 12 },
    },
    yAxis: {
      type: 'value',
      max: 100,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: gridColor } },
      axisLabel: { color: muted, fontSize: 11, formatter: '{value}%' },
    },
    series: [
      {
        name: '股票仓位',
        type: 'bar',
        stack: 'total',
        data: [75, 45, 20],
        itemStyle: { color: '#f5b82e', borderRadius: [6, 6, 0, 0] },
      },
      {
        name: '现金仓位',
        type: 'bar',
        stack: 'total',
        data: [25, 55, 80],
        itemStyle: { color: isDark.value ? '#334155' : '#cbd5e1', borderRadius: [6, 6, 0, 0] },
      },
    ],
  }
})

const starterChartOption = computed(() => {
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
          { value: 15, name: '股票A', itemStyle: { color: '#ef4444' } },
          { value: 15, name: '股票B', itemStyle: { color: '#f97316' } },
          { value: 10, name: '股票C', itemStyle: { color: '#f5b82e' } },
          { value: 10, name: '股票D', itemStyle: { color: '#38bdf8' } },
          { value: 20, name: '观察仓', itemStyle: { color: '#8b5cf6' } },
          { value: 30, name: '现金子弹', itemStyle: { color: isDark.value ? '#334155' : '#cbd5e1' } },
        ],
      },
    ],
  }
})
</script>

<style scoped>
.risk-page { max-width: 880px; }
.page-intro { font-size: 1.05rem; line-height: 1.9; color: var(--vp-c-text-2); margin-bottom: 2rem; }
h2 { font-size: 1.5rem; font-weight: 700; margin-top: 2.5rem; margin-bottom: 0.75rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--vp-c-border); }
h3 { font-size: 1.08rem; font-weight: 700; margin: 0 0 0.5rem; }
p { line-height: 1.85; color: var(--vp-c-text-2); margin-bottom: 1rem; }
ul, ol { padding-left: 1.2rem; line-height: 1.8; color: var(--vp-c-text-2); }
li { margin-bottom: 0.35rem; }
.rule-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin: 1.25rem 0; }
.rule-card,
.model-box,
.summary-box {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
}
.rule-num {
  display: inline-flex;
  margin-bottom: 0.65rem;
  padding: 0.18rem 0.55rem;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 0.78rem;
  font-weight: 800;
}
.rule-card p,
.summary-box p { margin: 0; }
.model-box { border-left: 3px solid var(--vp-c-brand-1); }
.summary-box { border: 2px solid var(--vp-c-brand-1); margin-top: 1.5rem; }
@media (max-width: 760px) {
  .rule-grid { grid-template-columns: 1fr; }
}
</style>
