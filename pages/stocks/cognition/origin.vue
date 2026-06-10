<template>
  <div class="p-6 max-w-4xl mx-auto">
    <div class="mb-10">
      <h1 class="text-3xl font-bold mb-4 text-[var(--vp-c-text-1)]">股票交易的由来</h1>
      <p class="text-lg text-[var(--vp-c-text-2)]">了解历史，才能更好地理解股票的本质。股票不仅仅是屏幕上跳动的数字，它背后是人类商业文明的伟大创新。</p>
    </div>

    <!-- 核心概念 -->
    <div class="p-6 rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] mb-10">
      <h2 class="text-xl font-bold mb-3 text-[var(--vp-c-text-1)]">什么是股票的本质？</h2>
      <p class="text-[var(--vp-c-text-2)] leading-relaxed">
        股票的本质是<strong class="text-[var(--vp-c-text-1)]">所有权凭证</strong>和<strong class="text-[var(--vp-c-text-1)]">风险共担、利益共享的工具</strong>。
        在没有股票之前，一个人想要做大生意，受限于个人资金；而有了股票，无数人的小资金可以汇聚成办大事的巨额资本，同时把巨大的风险分散给所有人。
      </p>
    </div>

    <!-- 历史时间轴 -->
    <div class="mb-10">
      <h2 class="text-xl font-bold mb-8 pb-2 border-b-2 border-[var(--vp-c-brand-1)] inline-block text-[var(--vp-c-text-1)]">
        股票发展的历史长河
      </h2>

      <div class="relative border-l-2 border-[var(--vp-c-divider)] ml-3 space-y-8">
        <div v-for="(item, index) in timeline" :key="index" class="relative pl-8">
          <div class="absolute w-3 h-3 bg-[var(--vp-c-brand-1)] rounded-full -left-[7px] top-1.5" />
          <div class="p-5 rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)]">
            <span class="text-sm font-bold text-[var(--vp-c-brand-1)] mb-1 block">{{ item.era }}</span>
            <h3 class="text-lg font-bold mb-2 text-[var(--vp-c-text-1)]">{{ item.title }}</h3>
            <p class="text-[var(--vp-c-text-2)] text-sm leading-relaxed" v-html="item.desc" />
          </div>
        </div>
      </div>
    </div>

    <!-- 股票市场的影响 -->
    <div class="mb-8">
      <h2 class="text-xl font-bold mb-6 pb-2 border-b-2 border-[var(--vp-c-brand-1)] inline-block text-[var(--vp-c-text-1)]">
        股票市场对世界的影响
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="p-5 rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)]">
          <h3 class="font-bold mb-2 text-[var(--vp-c-text-1)]">企业融资</h3>
          <p class="text-sm text-[var(--vp-c-text-2)]">帮助优秀企业获取低成本的长期资金，用于研发和扩张。</p>
        </div>
        <div class="p-5 rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)]">
          <h3 class="font-bold mb-2 text-[var(--vp-c-text-1)]">财富分配</h3>
          <p class="text-sm text-[var(--vp-c-text-2)]">普通人可以通过购买股票，分享国家经济增长和优秀企业发展的红利。</p>
        </div>
        <div class="p-5 rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)]">
          <h3 class="font-bold mb-2 text-[var(--vp-c-text-1)]">价格发现</h3>
          <p class="text-sm text-[var(--vp-c-text-2)]">通过千万人的买卖博弈，为资产进行合理定价，引导资源高效配置。</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const timeline = [
  {
    era: '公元 1602 年 · 荷兰',
    title: '世界上第一家股份制公司',
    desc: '为了进行高风险、高回报的远洋贸易，荷兰东印度公司（VOC）成立。由于单次出海成本极高且面临海难、海盗等风险，公司向全社会融资。任何普通人都可以出资，公司发给他们一张凭证。这便是<strong>世界上第一只股票</strong>的雏形。',
  },
  {
    era: '公元 1611 年 · 阿姆斯特丹',
    title: '第一个证券交易所',
    desc: '出资人如果急需用钱怎么办？他们开始在阿姆斯特丹的一座桥上交换手里的凭证，这就形成了早期的二级市场。随后，阿姆斯特丹证券交易所成立，<strong>股票流动性</strong>的概念由此诞生，极大地促进了资本的流通。',
  },
  {
    era: '18世纪末 - 19世纪 · 英国与美国',
    title: '工业革命的资本引擎',
    desc: '随着工业革命的爆发，修建铁路、开办大型工厂需要天文数字的资金。伦敦证券交易所和纽约证券交易所（华尔街）相继崛起。股票市场成为了连接社会闲散资金与实体经济发展的<strong>超级引擎</strong>。',
  },
  {
    era: '1990 年 · 中国',
    title: '中国股市的诞生',
    desc: '上海证券交易所和深圳证券交易所相继鸣锣开业，标志着中国资本市场迈入新纪元。从早期的"老八股"到如今数千家上市公司，中国股市成为了经济发展的重要晴雨表。',
  },
]
</script>
