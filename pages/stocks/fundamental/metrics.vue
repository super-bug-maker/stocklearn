<template>
  <div class="fundamental-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">核心选股指标实战 —— 用数据筛出好公司</h1>
    <p class="page-intro">
      基本面选股不是靠感觉，也不是看到“龙头”“低估”“高成长”几个词就冲进去。新手最需要的是一套<strong>可重复、可比较、能排雷</strong>的指标框架。指标不会告诉你明天涨不涨，但能帮你判断这家公司值不值得进入股票池。
    </p>

    <ECharts :option="metricsChartOption" :height="440" :min-height="390" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>雷达图用 6 个维度对比“优质公司”和“风险公司”。优质标的通常不是某一个指标特别夸张，而是盈利能力、现金质量、负债控制、分红和成长性比较均衡。风险公司往往只有估值便宜或题材好看，但现金流、负债、利润质量拖后腿。</p>
    </div>

    <h2 id="roe">一、ROE：衡量企业盈利能力的黄金指标</h2>
    <p><strong>ROE（净资产收益率）= 净利润 ÷ 净资产。</strong>它衡量的是公司用股东的钱赚钱的能力。简单说，同样有 100 元净资产，A 公司一年赚 20 元，B 公司一年赚 5 元，A 的资本效率明显更高。</p>

    <div class="formula-box">
      <p><strong>ROE 高且稳定</strong>，往往说明公司有较强商业模式、品牌能力、渠道能力或成本优势。</p>
    </div>

    <table>
      <thead>
        <tr>
          <th>ROE 水平</th>
          <th>大致含义</th>
          <th>新手处理方式</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>&gt; 15%</strong></td>
          <td>盈利能力较强，值得重点研究。</td>
          <td>看是否连续多年维持，而不是一年爆发。</td>
        </tr>
        <tr>
          <td><strong>8% - 15%</strong></td>
          <td>中等偏稳，要结合行业属性。</td>
          <td>看成长性和估值是否匹配。</td>
        </tr>
        <tr>
          <td><strong>&lt; 8%</strong></td>
          <td>资本效率偏低，可能竞争力不足。</td>
          <td>除非处于周期底部，否则谨慎。</td>
        </tr>
      </tbody>
    </table>

    <h2 id="valuation">二、PE / PB：估值高低判断，不追高、不乱抄底</h2>
    <p>估值指标解决的是“贵不贵”。但估值不能机械使用，低 PE 不一定便宜，高 PE 也不一定贵。关键要看<strong>盈利稳定性、成长速度、行业空间和市场预期</strong>。</p>

    <div class="valuation-grid">
      <div class="valuation-card">
        <h3>PE 市盈率</h3>
        <p>股价相当于每股利润的多少倍。适合盈利稳定的公司，比如消费、医药、公用事业中的成熟企业。</p>
        <p class="tag">重点看：利润能否持续</p>
      </div>
      <div class="valuation-card">
        <h3>PB 市净率</h3>
        <p>股价相当于每股净资产的多少倍。适合银行、地产、周期资源等资产较重的行业。</p>
        <p class="tag">重点看：资产质量是否真实</p>
      </div>
    </div>

    <div class="callout-warning">
      <strong>低估值陷阱</strong>
      <p>有些公司 PE 很低，不是市场错杀，而是利润即将下滑、行业景气度变差、资产质量有问题。估值便宜必须和基本面改善同时出现，才更有意义。</p>
    </div>

    <h2 id="quality">三、毛利率、净利率、负债率、分红率怎么用</h2>
    <p>单个指标容易误判，组合起来才有筛选价值。你可以把这些指标看成公司的“体检项目”。</p>

    <table>
      <thead>
        <tr>
          <th>指标</th>
          <th>看什么</th>
          <th>实战判断</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>毛利率</strong></td>
          <td>产品定价权和竞争压力。</td>
          <td>长期稳定比短期很高更重要，持续下滑要警惕。</td>
        </tr>
        <tr>
          <td><strong>净利率</strong></td>
          <td>最终利润留下多少。</td>
          <td>净利率提升通常说明费用控制或规模效应变好。</td>
        </tr>
        <tr>
          <td><strong>资产负债率</strong></td>
          <td>公司杠杆和财务风险。</td>
          <td>轻资产公司高负债要谨慎，重资产行业要和同行比。</td>
        </tr>
        <tr>
          <td><strong>分红率</strong></td>
          <td>公司是否愿意回报股东。</td>
          <td>稳定分红通常代表现金流较好，但高分红也可能意味着成长空间有限。</td>
        </tr>
      </tbody>
    </table>

    <h2 id="standard">四、高质量个股筛选标准：可直接套用</h2>
    <p>下面是一套偏稳健的新手筛选框架，不追求选出所有牛股，而是尽量减少踩雷概率。不同产业会有差异，但作为第一轮筛选足够好用。</p>

    <div class="screen-box">
      <h3>稳健型股票池筛选条件</h3>
      <ul>
        <li>ROE 连续 3 年大于 12%，且没有剧烈下滑。</li>
        <li>经营现金流连续 3 年为正，最好大于或接近净利润。</li>
        <li>资产负债率低于同行中位数，没有明显短债压力。</li>
        <li>毛利率和净利率稳定，主营业务没有持续恶化。</li>
        <li>PE / PB 处于自身历史合理区间，没有明显透支增长。</li>
        <li>营收和扣非净利润保持增长，增长来源清晰。</li>
      </ul>
    </div>

    <div class="summary-box">
      <p><strong>记住：</strong>指标不是答案，而是过滤器。先用指标排除明显不好的公司，再去研究商业模式、行业空间和估值位置。</p>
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
  { id: 'title', title: '核心选股指标', level: 1 },
  { id: 'roe', title: 'ROE', level: 2 },
  { id: 'valuation', title: 'PE / PB', level: 2 },
  { id: 'quality', title: '质量指标', level: 2 },
  { id: 'standard', title: '筛选标准', level: 2 },
]

const metricsChartOption = computed(() => {
  const textColor = isDark.value ? '#cbd5e1' : '#334155'
  const muted = isDark.value ? '#64748b' : '#94a3b8'
  const bg = isDark.value ? 'rgba(15,23,42,0.96)' : 'rgba(255,255,255,0.96)'

  return {
    tooltip: {
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
    },
    legend: {
      data: ['优质公司', '风险公司'],
      top: 4,
      textStyle: { color: muted, fontSize: 11 },
    },
    radar: {
      radius: '62%',
      center: ['50%', '56%'],
      indicator: [
        { name: 'ROE', max: 100 },
        { name: '现金流', max: 100 },
        { name: '低负债', max: 100 },
        { name: '毛利率', max: 100 },
        { name: '成长性', max: 100 },
        { name: '分红', max: 100 },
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
            value: [86, 88, 78, 82, 76, 70],
            name: '优质公司',
            areaStyle: { color: 'rgba(245,184,46,0.18)' },
            lineStyle: { color: '#f5b82e', width: 2.4 },
            itemStyle: { color: '#f5b82e' },
          },
          {
            value: [42, 28, 36, 48, 62, 18],
            name: '风险公司',
            areaStyle: { color: 'rgba(34,197,94,0.12)' },
            lineStyle: { color: '#22c55e', width: 2 },
            itemStyle: { color: '#22c55e' },
          },
        ],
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

.formula-box,
.valuation-card,
.screen-box,
.summary-box {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.2rem 1.4rem;
  margin: 1.2rem 0;
}

.formula-box {
  border-left: 3px solid var(--vp-c-brand-1);
}

.formula-box p,
.summary-box p { margin: 0; }

.valuation-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin: 1.25rem 0;
}

.valuation-card {
  margin: 0;
}

.valuation-card .tag {
  color: var(--vp-c-brand-1);
  font-weight: 700;
  margin: 0;
}

.screen-box {
  border-left: 3px solid var(--vp-c-brand-1);
}

.summary-box {
  border: 2px solid var(--vp-c-brand-1);
}

@media (max-width: 760px) {
  .valuation-grid { grid-template-columns: 1fr; }
}
</style>
