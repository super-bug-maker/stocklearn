<template>
  <div class="risk-page">
    <PageOutline :data="outlineData" />

    <h1 id="title">股市风控终极逻辑 —— 先活下来，才有资格赚钱</h1>
    <p class="page-intro">
      绝大多数人亏钱，不是因为完全不会选股，而是因为一亏就扛、一涨就飘、一次错了还想用更大的仓位翻本。风控的核心不是让你每次都对，而是让你<strong>错了也不会出局</strong>。
    </p>

    <ECharts :option="survivalChartOption" :height="420" :min-height="360" />

    <div class="callout-tip">
      <strong>图表说明</strong>
      <p>上面的图不是预测收益，而是在讲一个朴素道理：每次只亏一点，账户还能继续向前走；一次重仓大亏，后面哪怕连续赚钱，也要先填坑。风控就是给未来的自己保留翻盘机会。</p>
    </div>

    <h2 id="profit-nature">一、盈利的本质：小赚 + 少亏 + 复利</h2>
    <p>普通人稳定盈利，不靠天天抓涨停，而靠三件事：赚到合理利润、亏损控制得住、长期重复做正确动作。就像滚雪球，雪不一定每天都变大，但不能中途掉进沟里。</p>

    <div class="logic-grid">
      <div class="logic-card">
        <span class="logic-num">01</span>
        <h3>小赚</h3>
        <p>每次赚 3%、5%、8% 都可以，关键是别贪到最后坐过山车。能稳定拿走的钱，才叫利润。</p>
      </div>
      <div class="logic-card">
        <span class="logic-num">02</span>
        <h3>少亏</h3>
        <p>亏损不是失败，亏到不敢动才是失败。把单次亏损压小，账户就不会被一次错误打穿。</p>
      </div>
      <div class="logic-card">
        <span class="logic-num">03</span>
        <h3>复利</h3>
        <p>复利怕的不是慢，而是大回撤。账户从 100 万亏到 50 万，需要再赚 100% 才能回本。</p>
      </div>
    </div>

    <h2 id="blow-up">二、爆仓或大亏的常见原因汇总</h2>
    <p>普通股票账户不一定会像期货那样“爆仓”，但会出现事实上的大伤筋动骨：本金腰斩、长期深套、心态崩盘。原因通常不是一个，而是一串错误叠加。</p>

    <table>
      <thead>
        <tr>
          <th>错误动作</th>
          <th>大白话解释</th>
          <th>最后常见结果</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>满仓一只票</strong></td>
          <td>把所有希望押在一个篮子里。</td>
          <td>一旦踩雷，整个账户一起受伤。</td>
        </tr>
        <tr>
          <td><strong>跌了死扛</strong></td>
          <td>不愿认错，把短线亏损熬成长线套牢。</td>
          <td>资金被锁死，机会来了也没钱买。</td>
        </tr>
        <tr>
          <td><strong>越跌越补</strong></td>
          <td>不是因为逻辑更强，而是想把成本摊低。</td>
          <td>小亏变大亏，大亏变重伤。</td>
        </tr>
        <tr>
          <td><strong>融资加杠杆</strong></td>
          <td>用借来的钱放大贪心和恐惧。</td>
          <td>判断只错一次，就可能被迫卖在最低点。</td>
        </tr>
      </tbody>
    </table>

    <h2 id="ammo">三、新手风控第一原则：永远留子弹</h2>
    <p>“留子弹”就是账户里永远留一部分现金或低风险仓位。它的作用不是让你显得保守，而是让你在市场突然下跌、好机会出现、原计划出错时，还有选择权。</p>

    <div class="ammo-box">
      <h3>为什么一定要留现金？</h3>
      <ul>
        <li><strong>防守：</strong>市场跌得很急时，你不用被迫割肉腾钱。</li>
        <li><strong>进攻：</strong>真正便宜的好公司出现时，你有钱分批买。</li>
        <li><strong>稳心态：</strong>不是满仓硬扛，睡觉都会踏实很多。</li>
      </ul>
    </div>

    <div class="callout-warning">
      <strong>风控不是看空市场</strong>
      <p>风控不是让你永远不买，而是让你别在最危险的时候把自己逼到没有退路。普通人最重要的优势，不是消息快，而是能活得久。</p>
    </div>

    <div class="summary-box">
      <p><strong>这一节记一句话：</strong>赚钱靠机会，活下来靠风控。先把亏损控制住，再谈长期复利。</p>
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
  { id: 'title', title: '风控终极逻辑', level: 1 },
  { id: 'profit-nature', title: '盈利本质', level: 2 },
  { id: 'blow-up', title: '大亏原因', level: 2 },
  { id: 'ammo', title: '永远留子弹', level: 2 },
]

const survivalChartOption = computed(() => {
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
      formatter: (params: any[]) => {
        const name = params[0]?.axisValue ?? ''
        const lines = params.map(item => `${item.marker}${item.seriesName}: ${item.value}万`)
        return [name, ...lines].join('<br/>')
      },
    },
    legend: {
      data: ['重仓硬扛', '控制亏损'],
      top: 4,
      textStyle: { color: muted, fontSize: 11 },
    },
    grid: { left: '8%', right: '4%', top: '16%', bottom: '12%' },
    xAxis: {
      type: 'category',
      data: ['起点', '第1次错误', '第2次机会', '第3次波动', '第4次机会', '一年后'],
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#334155' } },
      axisLabel: { color: muted, fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      min: 40,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: gridColor } },
      axisLabel: { color: muted, fontSize: 11, formatter: '{value}万' },
    },
    series: [
      {
        name: '重仓硬扛',
        type: 'line',
        data: [100, 62, 70, 52, 58, 66],
        smooth: true,
        symbolSize: 7,
        lineStyle: { color: '#22c55e', width: 3 },
        itemStyle: { color: '#22c55e' },
        areaStyle: { color: 'rgba(34,197,94,0.1)' },
      },
      {
        name: '控制亏损',
        type: 'line',
        data: [100, 94, 101, 96, 106, 116],
        smooth: true,
        symbolSize: 7,
        lineStyle: { color: '#f5b82e', width: 3 },
        itemStyle: { color: '#f5b82e' },
        areaStyle: { color: 'rgba(245,184,46,0.13)' },
      },
    ],
  }
})
</script>

<style scoped>
.risk-page { max-width: 880px; }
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
h3 { font-size: 1.08rem; font-weight: 700; margin: 0 0 0.5rem; }
p { line-height: 1.85; color: var(--vp-c-text-2); margin-bottom: 1rem; }
ul, ol { padding-left: 1.2rem; line-height: 1.8; color: var(--vp-c-text-2); }
li { margin-bottom: 0.35rem; }
.logic-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin: 1.25rem 0;
}
.logic-card,
.ammo-box,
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
.ammo-box { border-left: 3px solid var(--vp-c-brand-1); }
.summary-box {
  border: 2px solid var(--vp-c-brand-1);
  margin-top: 1.5rem;
}
@media (max-width: 760px) {
  .logic-grid { grid-template-columns: 1fr; }
}
</style>
