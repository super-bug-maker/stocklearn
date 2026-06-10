<template>
  <div class="p-6 max-w-4xl mx-auto">
    <div class="mb-10">
      <h1 class="text-3xl font-bold mb-4 text-[var(--vp-c-text-1)]">股市世界观：防亏保命的生存法则</h1>
      <p class="text-lg text-[var(--vp-c-text-2)]">在股市中，比技术更重要的是<strong class="text-[#ef4444]">认知</strong>。技术决定你能赚多少，认知决定你能活多久。</p>
    </div>

    <!-- 五大生存法则 -->
    <div class="mb-10">
      <h2 class="text-xl font-bold mb-6 pb-2 border-b-2 border-[var(--vp-c-brand-1)] inline-block text-[var(--vp-c-text-1)]">
        交易者的五大护城河
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div v-for="(item, index) in principles" :key="index" class="p-5 rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)]">
          <h3 class="text-lg font-bold mb-1 text-[var(--vp-c-text-1)]">{{ item.title }}：{{ item.subtitle }}</h3>
          <p class="text-[var(--vp-c-text-2)] leading-relaxed mb-3 text-sm">{{ item.desc }}</p>
          <div class="border-l-2 border-[var(--vp-c-divider)] pl-3 text-sm text-[var(--vp-c-text-3)]">
            {{ item.reflection }}
          </div>
        </div>
      </div>
    </div>

    <!-- 盈亏数学真相 -->
    <div class="mb-10">
      <h2 class="text-xl font-bold mb-6 pb-2 border-b-2 border-[#ef4444] inline-block text-[var(--vp-c-text-1)]">
        必须懂的盈亏数学题
      </h2>
      <div class="p-5 rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)]">
        <p class="text-[var(--vp-c-text-2)] mb-4">
          为什么说"防亏保命"是第一要务？来看一组残酷的数学真相：
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b-2 border-[var(--vp-c-divider)]">
                <th class="py-3 px-4 font-bold text-[var(--vp-c-text-1)] text-sm bg-[var(--vp-c-bg-mute)]">如果你亏损了</th>
                <th class="py-3 px-4 font-bold text-[var(--vp-c-text-1)] text-sm bg-[var(--vp-c-bg-mute)]">要回本你需要赚</th>
                <th class="py-3 px-4 font-bold text-[var(--vp-c-text-1)] text-sm bg-[var(--vp-c-bg-mute)]">结论</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--vp-c-divider)]">
              <tr>
                <td class="py-3 px-4 text-[#ef4444] font-bold text-sm">-10%</td>
                <td class="py-3 px-4 text-[#22c55e] font-bold text-sm">+11.11%</td>
                <td class="py-3 px-4 text-[var(--vp-c-text-2)] text-sm">轻微回撤，容易修复</td>
              </tr>
              <tr>
                <td class="py-3 px-4 text-[#ef4444] font-bold text-sm">-20%</td>
                <td class="py-3 px-4 text-[#22c55e] font-bold text-sm">+25.00%</td>
                <td class="py-3 px-4 text-[var(--vp-c-text-2)] text-sm">开始吃力，需要一波行情</td>
              </tr>
              <tr>
                <td class="py-3 px-4 text-[#ef4444] font-bold text-sm">-50%</td>
                <td class="py-3 px-4 text-[#22c55e] font-bold text-sm">+100.00%</td>
                <td class="py-3 px-4 text-[var(--vp-c-text-2)] text-sm">资产腰斩，需要翻倍才能回本</td>
              </tr>
              <tr>
                <td class="py-3 px-4 text-[#ef4444] font-bold text-sm">-80%</td>
                <td class="py-3 px-4 text-[#22c55e] font-bold text-sm">+400.00%</td>
                <td class="py-3 px-4 text-[var(--vp-c-text-2)] text-sm">基本出局，极难翻身</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-4 text-sm text-[#ef4444] font-bold text-center">
          永远把风险控制放在第一位！活下去，才有机会输出。
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
const principles = [
  {
    title: '耐心',
    subtitle: '学会空仓等待',
    desc: '股市里90%的时间是垃圾时间，只有10%的时间是赚钱行情。耐心等待属于你的交易信号出现，空仓也是一种极其重要的操作。',
    reflection: '今天我是在按计划交易，还是仅仅因为手痒想买点什么？',
  },
  {
    title: '克制',
    subtitle: '严格执行纪律',
    desc: '市场总有无尽的诱惑。克制随意追高的冲动，克制频繁交易的欲望，严格执行你设定好的止损和止盈纪律。',
    reflection: '这笔交易符合我的买入条件吗？如果不符合，我为什么还要买？',
  },
  {
    title: '不贪',
    subtitle: '截断利润，落袋为安',
    desc: '不要总想着买在最低点、卖在最高点，那是神仙做的事。吃鱼只吃中段，赚认知范围内的钱，达到目标就果断离场。',
    reflection: '我已经达到了预期的盈利目标，为什么还不卖？是因为分析改变了，还是纯粹因为贪婪？',
  },
  {
    title: '不恐',
    subtitle: '理性面对波动',
    desc: '下跌是市场的常态。如果没有触发你的止损线，不要因为盘中的剧烈震荡而恐慌交出筹码。恐惧往往来源于仓位过重或对所买标的的不了解。',
    reflection: '我现在的恐慌是因为基本面恶化，还是单纯被阴线吓到了？',
  },
  {
    title: '不赌',
    subtitle: '敬畏市场，拒绝全仓',
    desc: '永远不要把股市当成赌场，不要借钱炒股，不要轻易满仓单只股票。一旦有了赌徒心理，离爆仓出局就不远了。',
    reflection: '如果这笔交易亏损，会影响我的正常生活吗？',
  },
]
</script>
