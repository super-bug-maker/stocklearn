<template>
  <div class="fundamental-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">三大财务报表零基础读懂</h1>
    <p class="page-intro">
      财报不是会计考试，新手也不需要一上来就精通所有科目。你只要先抓住三张表各自回答的问题：<strong>资产负债表看安全，利润表看赚钱，现金流量表看真假</strong>。能用这三张表避开明显的雷，基本面分析就已经超过很多只看故事的人。
    </p>

    <ECharts :option="statementChartOption" :height="430" :min-height="380" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>上图用一家模拟公司的 4 年数据展示“营收增长、利润增长、经营现金流”之间的关系。真正优质的公司，通常不是只有营收好看，而是利润和现金流也能跟上。若利润增长很快，但经营现金流长期跟不上，就要警惕利润质量。</p>
    </div>

    <h2 id="balance-sheet">一、资产负债表：看安全、看风险、看雷点</h2>
    <p>资产负债表回答的问题是：<strong>这家公司现在家底怎么样，欠了多少钱，有没有爆雷风险。</strong>它像一张体检报告，短期利润再好，如果资产负债表很脆弱，也可能一遇到行业下行就扛不住。</p>

    <table>
      <thead>
        <tr>
          <th>重点项目</th>
          <th>怎么看</th>
          <th>新手警戒线</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>货币资金</strong></td>
          <td>账上现金是否充足，能否覆盖短期债务和日常经营。</td>
          <td>现金少、短债多，要小心资金链压力。</td>
        </tr>
        <tr>
          <td><strong>应收账款</strong></td>
          <td>卖了货但钱还没收回来，增长过快可能代表收入质量差。</td>
          <td>应收增速明显高于营收增速，要警惕。</td>
        </tr>
        <tr>
          <td><strong>存货</strong></td>
          <td>库存是否积压。消费、制造企业尤其要看。</td>
          <td>存货大增但销售没跟上，可能要减值。</td>
        </tr>
        <tr>
          <td><strong>有息负债</strong></td>
          <td>银行借款、债券等需要付利息的钱。</td>
          <td>利润不稳却高负债，风险很大。</td>
        </tr>
      </tbody>
    </table>

    <h2 id="income-statement">二、利润表：看赚钱能力、看增长、看毛利率</h2>
    <p>利润表回答的问题是：<strong>公司这一年到底赚没赚钱，靠什么赚钱。</strong>新手重点看三件事：营收是否增长、毛利率是否稳定、净利润是否来自主营业务。</p>

    <div class="metric-grid">
      <div class="metric-card">
        <strong>营收</strong>
        <p>公司卖出了多少产品或服务。营收增长是业务扩张的第一信号，但不能单独看。</p>
      </div>
      <div class="metric-card">
        <strong>毛利率</strong>
        <p>产品有没有定价权。毛利率越稳，说明竞争压力相对可控。</p>
      </div>
      <div class="metric-card">
        <strong>净利润</strong>
        <p>扣完成本、费用、税之后真正留下的钱。要看是否可持续。</p>
      </div>
      <div class="metric-card">
        <strong>扣非净利润</strong>
        <p>剔除一次性收益后的利润，更能反映主营业务质量。</p>
      </div>
    </div>

    <div class="callout-warning">
      <strong>利润表最常见的坑</strong>
      <p>只看净利润同比大增，却不看增长来源。卖资产、政府补助、投资收益都可能让利润短期变漂亮，但这不代表主营业务变强。</p>
    </div>

    <h2 id="cash-flow">三、现金流量表：最真实的企业赚钱数据</h2>
    <p>现金流量表回答的问题是：<strong>利润有没有变成真金白银。</strong>会计利润可以受确认规则影响，但现金更难骗人。长期看，好公司往往有稳定、充沛的经营现金流。</p>

    <div class="cashflow-panel">
      <div>
        <h3>经营现金流</h3>
        <p>主营业务产生的现金，是最重要的一项。长期为正，说明公司真的能从生意里收回钱。</p>
      </div>
      <div>
        <h3>投资现金流</h3>
        <p>买设备、建工厂、并购、理财等。成长型公司阶段性为负不一定坏，但要看投入是否带来增长。</p>
      </div>
      <div>
        <h3>筹资现金流</h3>
        <p>借钱、还债、分红、增发。频繁融资补血，说明自身造血能力可能不足。</p>
      </div>
    </div>

    <h2 id="simple-method">四、新手极简读表法：不用精通，够用即可</h2>
    <p>刚开始读财报，不要试图把所有科目都研究透。你只要按下面顺序扫一遍，就能过滤掉很多明显不适合新手碰的公司。</p>

    <div class="checklist-box">
      <h3>5 分钟读表流程</h3>
      <ol>
        <li>先看资产负债率：是否明显高于同行，短债是否压身。</li>
        <li>再看营收和扣非净利润：是否连续增长，是否忽高忽低。</li>
        <li>看毛利率和净利率：是否稳定，有没有持续下滑。</li>
        <li>看经营现金流：是否长期为正，是否和净利润匹配。</li>
        <li>最后看应收账款和存货：有没有异常膨胀。</li>
      </ol>
    </div>

    <div class="summary-box">
      <p><strong>一句话记忆：</strong>资产负债表看会不会死，利润表看能不能赚，现金流量表看赚的钱是不是真的。</p>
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
  { id: 'title', title: '三大财务报表', level: 1 },
  { id: 'balance-sheet', title: '资产负债表', level: 2 },
  { id: 'income-statement', title: '利润表', level: 2 },
  { id: 'cash-flow', title: '现金流量表', level: 2 },
  { id: 'simple-method', title: '极简读表法', level: 2 },
]

const statementChartOption = computed(() => {
  const textColor = isDark.value ? '#cbd5e1' : '#334155'
  const muted = isDark.value ? '#64748b' : '#94a3b8'
  const gridColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const bg = isDark.value ? 'rgba(15,23,42,0.96)' : 'rgba(255,255,255,0.96)'

  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    legend: {
      data: ['营业收入', '净利润', '经营现金流'],
      top: 4,
      textStyle: { color: muted, fontSize: 11 },
    },
    grid: { left: '8%', right: '4%', top: '14%', bottom: '12%' },
    xAxis: {
      type: 'category',
      data: ['2022', '2023', '2024', '2025'],
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#334155' } },
      axisLabel: { color: muted, fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      name: '亿元',
      nameTextStyle: { color: muted },
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: gridColor } },
      axisLabel: { color: muted, fontSize: 11 },
    },
    series: [
      {
        name: '营业收入',
        type: 'bar',
        data: [86, 104, 126, 151],
        itemStyle: { color: 'rgba(59,130,246,0.68)' },
      },
      {
        name: '净利润',
        type: 'bar',
        data: [9.8, 12.6, 15.2, 18.9],
        itemStyle: { color: 'rgba(245,184,46,0.72)' },
      },
      {
        name: '经营现金流',
        type: 'line',
        data: [10.5, 13.8, 14.7, 20.2],
        smooth: true,
        symbolSize: 8,
        lineStyle: { color: '#22c55e', width: 2.6 },
        itemStyle: { color: '#22c55e' },
      },
    ],
  }
})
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
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
}

p {
  line-height: 1.85;
  color: var(--vp-c-text-2);
  margin-bottom: 1rem;
}

ul, ol { padding-left: 1.2rem; line-height: 1.8; color: var(--vp-c-text-2); }
li { margin-bottom: 0.35rem; }

.metric-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin: 1.25rem 0;
}

.metric-card,
.cashflow-panel > div,
.checklist-box,
.summary-box {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.2rem 1.4rem;
}

.metric-card strong {
  display: block;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.35rem;
}

.metric-card p,
.cashflow-panel p,
.summary-box p { margin: 0; }

.cashflow-panel {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin: 1.25rem 0;
}

.checklist-box {
  border-left: 3px solid var(--vp-c-brand-1);
}

.summary-box {
  border: 2px solid var(--vp-c-brand-1);
  margin-top: 1.5rem;
}

@media (max-width: 900px) {
  .cashflow-panel { grid-template-columns: 1fr; }
}

@media (max-width: 700px) {
  .metric-grid { grid-template-columns: 1fr; }
}
</style>
