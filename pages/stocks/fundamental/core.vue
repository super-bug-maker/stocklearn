<template>
  <div class="fundamental-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">基本面核心逻辑 —— 炒股就是买公司</h1>
    <p class="page-intro">
      技术分析回答的是“什么时候买”，基本面分析回答的是<strong>“买什么”</strong>。你买入的不是一串跳动的代码，而是一家公司的未来现金流、行业位置、管理能力和抗风险能力。基本面分析的第一目标不是抓涨停，而是<strong>排雷避雷，筛出值得长期跟踪的好公司</strong>。
    </p>

    <ECharts :option="valueChartOption" :height="420" :min-height="380" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>图中把股价拆成两部分：企业价值和市场情绪。长期看，企业价值持续提升，股价大概率会围绕价值中枢向上；短期看，市场情绪会让股价高估或低估。基本面投资的核心，就是尽量买到<strong>价值持续变好、情绪没有过度透支</strong>的公司。</p>
    </div>

    <h2 id="price-nature">一、股价涨跌的本质：企业价值 + 市场情绪</h2>
    <p>一只股票为什么会涨？最底层的原因只有两个：公司真的变好了，或者市场暂时愿意给它更高的价格。前者叫<strong>价值提升</strong>，后者叫<strong>情绪定价</strong>。</p>

    <div class="logic-grid">
      <div class="logic-card">
        <span class="logic-num">01</span>
        <h3>企业价值</h3>
        <p>收入增长、利润增长、现金流变好、行业地位提升、分红稳定，这些都会推高公司的内在价值。它慢，但更扎实。</p>
      </div>
      <div class="logic-card">
        <span class="logic-num">02</span>
        <h3>市场情绪</h3>
        <p>热点、政策、资金偏好、短期消息、估值泡沫，会让股价短期脱离价值。它快，但容易反噬。</p>
      </div>
    </div>

    <p>所以你会看到一种现象：好公司短期也会跌，差公司短期也会涨。因为短期价格由情绪驱动，长期价格由价值牵引。新手最容易亏钱的地方，就是把<strong>短期情绪上涨</strong>误认为<strong>长期价值变好</strong>。</p>

    <h2 id="value-investing">二、价值投资核心：长期持有优质企业</h2>
    <p>价值投资不是“买了不动”，也不是“跌了就补仓”。真正的价值投资有三个前提：</p>

    <div class="step-list">
      <div class="step-item">
        <span>1</span>
        <p><strong>公司要优秀：</strong>有稳定盈利能力、健康现金流、合理负债、清晰竞争优势。</p>
      </div>
      <div class="step-item">
        <span>2</span>
        <p><strong>价格要合理：</strong>好公司也不能无限贵。估值过高时，未来好消息已经提前计入价格。</p>
      </div>
      <div class="step-item">
        <span>3</span>
        <p><strong>逻辑要可跟踪：</strong>买入理由必须能用财报和行业变化验证，而不是靠一句“我看好”。</p>
      </div>
    </div>

    <div class="callout-warning">
      <strong>不要把“长期持有”当成借口</strong>
      <p>长期持有只适合基本面持续变好的公司。如果公司利润下滑、现金流恶化、负债升高、行业逻辑变坏，还死拿不放，那不是价值投资，是不愿认错。</p>
    </div>

    <h2 id="timeframe">三、短线看技术，中线看趋势，长线看基本面</h2>
    <p>不同持仓周期，核心矛盾不同。把工具用错周期，是很多交易系统混乱的源头。</p>

    <table>
      <thead>
        <tr>
          <th>周期</th>
          <th>主要看什么</th>
          <th>核心问题</th>
          <th>常见错误</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>短线</strong></td>
          <td>K 线、成交量、情绪、热点</td>
          <td>资金今天愿不愿意拉</td>
          <td>拿基本面给短线亏损找理由</td>
        </tr>
        <tr>
          <td><strong>中线</strong></td>
          <td>趋势、均线、行业景气度</td>
          <td>趋势有没有延续空间</td>
          <td>趋势破坏后仍幻想基本面救场</td>
        </tr>
        <tr>
          <td><strong>长线</strong></td>
          <td>财报、商业模式、估值、分红</td>
          <td>公司未来几年能不能持续赚钱</td>
          <td>只看故事，不看数据兑现</td>
        </tr>
      </tbody>
    </table>

    <h2 id="screening-mindset">四、基本面分析的正确姿势：先排雷，再选优</h2>
    <p>基本面不是为了证明你喜欢的股票一定会涨，而是为了<strong>筛掉不该碰的公司</strong>。很多亏损不是因为没买到大牛股，而是踩到了财务雷、业绩雷、估值雷。</p>

    <div class="filter-box">
      <h3>新手基本面三问</h3>
      <ul>
        <li><strong>它安全吗？</strong>负债是否过高，现金流是否长期为负，应收账款是否异常膨胀。</li>
        <li><strong>它赚钱吗？</strong>ROE、毛利率、净利率是否稳定，利润是否来自主营业务。</li>
        <li><strong>它贵不贵？</strong>估值是否明显透支未来增长，股价上涨是否只靠题材推动。</li>
      </ul>
    </div>

    <div class="summary-box">
      <p><strong>这一节的核心：</strong>股票不是彩票，股价背后是公司。短期可以被情绪推着走，长期一定要回到公司能不能持续创造价值。</p>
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
  { id: 'title', title: '基本面核心逻辑', level: 1 },
  { id: 'price-nature', title: '股价涨跌本质', level: 2 },
  { id: 'value-investing', title: '价值投资核心', level: 2 },
  { id: 'timeframe', title: '不同周期看什么', level: 2 },
  { id: 'screening-mindset', title: '先排雷再选优', level: 2 },
]

const valueChartOption = computed(() => {
  const textColor = isDark.value ? '#cbd5e1' : '#334155'
  const muted = isDark.value ? '#64748b' : '#94a3b8'
  const gridColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const bg = isDark.value ? 'rgba(15,23,42,0.96)' : 'rgba(255,255,255,0.96)'

  const years = ['第1年', '第2年', '第3年', '第4年', '第5年', '第6年', '第7年', '第8年']
  const value = [100, 112, 126, 143, 162, 184, 210, 238]
  const price = [100, 132, 118, 158, 149, 205, 265, 231]
  const emotion = price.map((item, index) => +(item - value[index]!).toFixed(1))

  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    legend: {
      data: ['企业价值', '市场价格', '情绪溢价'],
      top: 4,
      textStyle: { color: muted, fontSize: 11 },
    },
    grid: { left: '8%', right: '4%', top: '14%', bottom: '12%' },
    xAxis: {
      type: 'category',
      data: years,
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
        name: '企业价值',
        type: 'line',
        data: value,
        smooth: true,
        symbolSize: 7,
        lineStyle: { color: '#f5b82e', width: 3 },
        itemStyle: { color: '#f5b82e' },
      },
      {
        name: '市场价格',
        type: 'line',
        data: price,
        smooth: true,
        symbolSize: 7,
        lineStyle: { color: '#38bdf8', width: 2.2 },
        itemStyle: { color: '#38bdf8' },
      },
      {
        name: '情绪溢价',
        type: 'bar',
        data: emotion,
        itemStyle: {
          color: (params: { value: number }) => params.value >= 0 ? 'rgba(239,68,68,0.42)' : 'rgba(34,197,94,0.42)',
        },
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
  font-size: 1.08rem;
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

.logic-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin: 1.25rem 0;
}

.logic-card,
.filter-box,
.summary-box {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
}

.logic-num {
  display: block;
  color: var(--vp-c-brand-1);
  font-size: 0.85rem;
  font-weight: 800;
  margin-bottom: 0.4rem;
}

.logic-card p,
.summary-box p { margin: 0; }

.step-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 1.25rem 0;
}

.step-item {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  padding: 1rem 1.25rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
}

.step-item span {
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 800;
}

.step-item p { margin: 0; }

.filter-box {
  border-left: 3px solid var(--vp-c-brand-1);
}

.summary-box {
  border: 2px solid var(--vp-c-brand-1);
  margin-top: 1.5rem;
}

@media (max-width: 760px) {
  .logic-grid { grid-template-columns: 1fr; }
}
</style>
