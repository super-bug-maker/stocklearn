<template>
  <div class="fundamental-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">行业与宏观认知 —— 看懂公司所处的大环境</h1>
    <p class="page-intro">
      好公司也要放在行业和宏观环境里理解。同样一家公司，在行业景气上行时可能估值扩张，在行业下行时即使利润还不错，股价也可能被压制。基本面分析不能只看公司，还要看<strong>行业周期、政策方向、利率环境和市场情绪</strong>。
    </p>

    <ECharts :option="cycleChartOption" :height="430" :min-height="380" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>行业不是永远高景气。成长、成熟、衰退、复苏四个阶段，对应不同的交易逻辑。成长阶段市场愿意给高估值，成熟阶段更看盈利和分红，衰退阶段要先避险，复苏阶段则关注需求和利润率改善。</p>
    </div>

    <h2 id="industry-cycle">一、行业周期：成长、成熟、衰退行业交易逻辑</h2>
    <p>行业周期决定了公司增长的天花板。再优秀的公司，如果行业长期萎缩，也会越来越难；普通公司如果站在高景气行业里，也可能短期业绩爆发。</p>

    <table>
      <thead>
        <tr>
          <th>阶段</th>
          <th>典型特征</th>
          <th>交易逻辑</th>
          <th>风险点</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>成长</strong></td>
          <td>需求快速扩张，渗透率提升，竞争格局未定。</td>
          <td>看收入增速、市场空间、龙头份额。</td>
          <td>估值容易过热，故事兑现不及预期会杀估值。</td>
        </tr>
        <tr>
          <td><strong>成熟</strong></td>
          <td>需求稳定，竞争格局清晰，利润率较稳。</td>
          <td>看盈利质量、现金流、分红和估值。</td>
          <td>增长慢，估值弹性有限。</td>
        </tr>
        <tr>
          <td><strong>衰退</strong></td>
          <td>需求下滑，产能过剩，价格竞争加剧。</td>
          <td>优先避雷，只看少数强者恒强公司。</td>
          <td>低估值陷阱多，利润可能持续下修。</td>
        </tr>
        <tr>
          <td><strong>复苏</strong></td>
          <td>库存出清，需求恢复，产品价格或订单改善。</td>
          <td>看业绩拐点、量价改善和政策催化。</td>
          <td>复苏被证伪时，股价回撤快。</td>
        </tr>
      </tbody>
    </table>

    <h2 id="policy-rate">二、政策、利率、市场情绪对 A 股的影响</h2>
    <p>A 股对政策和流动性非常敏感。基本面好的公司，如果遇到利率上行、风险偏好下降，也可能估值收缩；而政策支持的方向，即使短期利润一般，也可能先涨预期。</p>

    <div class="macro-grid">
      <div class="macro-card">
        <h3>政策</h3>
        <p>产业政策决定资金关注方向。新能源、半导体、人工智能、国企改革等主题，往往都有政策预期推动。</p>
      </div>
      <div class="macro-card">
        <h3>利率</h3>
        <p>利率下降时，成长股估值更容易扩张；利率上升时，市场更偏好现金流稳定、分红较高的资产。</p>
      </div>
      <div class="macro-card">
        <h3>市场情绪</h3>
        <p>情绪高涨时，资金愿意买未来；情绪低迷时，市场只相信当下利润和现金流。</p>
      </div>
    </div>

    <div class="callout-warning">
      <strong>宏观不是用来预测每一天涨跌</strong>
      <p>新手最容易把宏观学成“听消息炒股”。宏观和政策更适合判断大方向、资金偏好和估值环境，不适合当作单日买卖信号。</p>
    </div>

    <h2 id="rotation">三、行业轮动逻辑：热点切换的底层规律</h2>
    <p>市场资金总是在寻找“更有性价比”的方向。一个行业涨多了、估值高了、预期打满了，资金就可能切到低位、有催化、有业绩拐点的新方向。</p>

    <div class="rotation-flow">
      <div>政策催化</div>
      <span>→</span>
      <div>资金关注</div>
      <span>→</span>
      <div>估值扩张</div>
      <span>→</span>
      <div>业绩验证</div>
      <span>→</span>
      <div>高低切换</div>
    </div>

    <p>行业轮动不是随机的，它通常围绕三个问题展开：</p>

    <div class="question-list">
      <div class="question-item">
        <strong>有没有新催化？</strong>
        <p>政策、订单、产品价格、技术突破、海外需求，都会成为行业重新被关注的理由。</p>
      </div>
      <div class="question-item">
        <strong>位置高不高？</strong>
        <p>同样的好消息，低位行业反应更强，高位行业可能变成利好兑现。</p>
      </div>
      <div class="question-item">
        <strong>业绩能不能跟上？</strong>
        <p>只涨预期不涨业绩，最后容易回到原点。能持续走强的行业，通常要有财报验证。</p>
      </div>
    </div>

    <h2 id="practice">四、新手怎么把行业和宏观用于选股</h2>
    <p>不要试图预测所有宏观变量。新手只需要把宏观和行业作为“筛选加分项”，和公司基本面结合起来看。</p>

    <div class="practice-box">
      <h3>行业宏观四步法</h3>
      <ol>
        <li>先判断行业处于成长、成熟、衰退还是复苏阶段。</li>
        <li>再看政策方向是否支持，利率环境是否有利于估值扩张。</li>
        <li>选择行业里财务质量更好、现金流更稳、竞争优势更清晰的公司。</li>
        <li>最后看估值和位置，避免在热点最拥挤时追高。</li>
      </ol>
    </div>

    <div class="summary-box">
      <p><strong>一句话总结：</strong>公司决定长期价值，行业决定增长空间，宏观决定估值环境。三者同向时，机会质量最高。</p>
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
  { id: 'title', title: '行业与宏观认知', level: 1 },
  { id: 'industry-cycle', title: '行业周期', level: 2 },
  { id: 'policy-rate', title: '政策利率情绪', level: 2 },
  { id: 'rotation', title: '行业轮动', level: 2 },
  { id: 'practice', title: '实战用法', level: 2 },
]

const cycleChartOption = computed(() => {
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
      data: ['行业景气度', '市场估值'],
      top: 4,
      textStyle: { color: muted, fontSize: 11 },
    },
    grid: { left: '8%', right: '4%', top: '14%', bottom: '12%' },
    xAxis: {
      type: 'category',
      data: ['复苏早期', '成长加速', '景气高点', '成熟稳定', '衰退下行', '底部修复'],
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
        name: '行业景气度',
        type: 'line',
        data: [35, 72, 92, 68, 28, 46],
        smooth: true,
        symbolSize: 8,
        lineStyle: { color: '#f5b82e', width: 3 },
        areaStyle: { color: isDark.value ? 'rgba(245,184,46,0.12)' : 'rgba(245,184,46,0.18)' },
        itemStyle: { color: '#f5b82e' },
      },
      {
        name: '市场估值',
        type: 'line',
        data: [42, 88, 96, 58, 22, 34],
        smooth: true,
        symbolSize: 7,
        lineStyle: { color: '#38bdf8', width: 2.2 },
        itemStyle: { color: '#38bdf8' },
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

.macro-grid,
.question-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin: 1.25rem 0;
}

.macro-card,
.question-item,
.practice-box,
.summary-box {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.2rem 1.4rem;
}

.macro-card p,
.question-item p,
.summary-box p { margin: 0; }

.rotation-flow {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin: 1.25rem 0;
  flex-wrap: wrap;
}

.rotation-flow div {
  padding: 0.7rem 1rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  color: var(--vp-c-text-1);
  font-weight: 700;
}

.rotation-flow span {
  color: var(--vp-c-brand-1);
  font-weight: 800;
}

.practice-box {
  border-left: 3px solid var(--vp-c-brand-1);
  margin: 1.25rem 0;
}

.summary-box {
  border: 2px solid var(--vp-c-brand-1);
  margin-top: 1.5rem;
}

@media (max-width: 900px) {
  .macro-grid,
  .question-list { grid-template-columns: 1fr; }
}
</style>
