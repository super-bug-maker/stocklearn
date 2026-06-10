<template>
  <div class="p-6 max-w-3xl mx-auto">
    <PageOutline :data="outlineData" />
    <!-- 页面标题 -->
    <header class="mb-12">
      <h1 id="trading-rules" class="text-3xl font-bold mb-3 text-[var(--vp-c-text-1)]">交易规则与基础名词</h1>
      <p class="text-[var(--vp-c-text-2)] leading-relaxed">在正式上战场前，必须熟悉武器装备和战场规则。搞懂怎么赚钱、怎么算账，是交易的第一步。</p>
    </header>

    <!-- 1. 如何赚钱 -->
    <section class="mb-12">
      <h2 id="how-to-make-money" class="text-lg font-semibold mb-5 text-[var(--vp-c-text-1)]">股票是怎么赚钱的？</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div class="rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] p-5">
          <div class="text-sm font-semibold text-[#ef4444] mb-3">资本利得 &mdash; 低买高卖</div>
          <p class="text-[var(--vp-c-text-2)] text-sm leading-relaxed mb-4">以较低价格买入，等价格上涨后卖出，赚取中间差价。这是绝大多数股民的赚钱方式。</p>
          <p class="text-xs text-[var(--vp-c-text-3)]">例：10元买入1000股，涨到12元卖出，获利 2000 元。</p>
        </div>
        <div class="rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] p-5">
          <div class="text-sm font-semibold text-[var(--vp-c-brand-1)] mb-3">股息分红 &mdash; 公司分红</div>
          <p class="text-[var(--vp-c-text-2)] text-sm leading-relaxed mb-4">持有股票就是公司股东，公司盈利并决定分红时，按持股比例获得现金或股票派息。</p>
          <p class="text-xs text-[var(--vp-c-text-3)]">例：持有1000股，每股派息0.5元，获分红 500 元。</p>
        </div>
      </div>
    </section>

    <!-- 2. 多与空 -->
    <section class="mb-12">
      <h2 id="long-and-short" class="text-lg font-semibold mb-5 text-[var(--vp-c-text-1)]">必懂的黑话：多与空</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div class="rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] p-5">
          <div class="text-sm font-semibold text-[#ef4444] mb-4">多头 / 做多</div>
          <dl class="space-y-3 text-sm">
            <div>
              <dt class="text-[var(--vp-c-text-1)] font-medium">多头 (Bull)</dt>
              <dd class="text-[var(--vp-c-text-2)] mt-0.5">看好后市，认为价格会上涨的投资者。</dd>
            </div>
            <div>
              <dt class="text-[var(--vp-c-text-1)] font-medium">做多 (Long)</dt>
              <dd class="text-[var(--vp-c-text-2)] mt-0.5">先买入，等涨了再卖出。A股最基础的交易方式。</dd>
            </div>
          </dl>
        </div>
        <div class="rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] p-5">
          <div class="text-sm font-semibold text-[#22c55e] mb-4">空头 / 做空</div>
          <dl class="space-y-3 text-sm">
            <div>
              <dt class="text-[var(--vp-c-text-1)] font-medium">空头 (Bear)</dt>
              <dd class="text-[var(--vp-c-text-2)] mt-0.5">不看好后市，认为价格会下跌的投资者。</dd>
            </div>
            <div>
              <dt class="text-[var(--vp-c-text-1)] font-medium">做空 (Short)</dt>
              <dd class="text-[var(--vp-c-text-2)] mt-0.5">借股票先高价卖出，跌了再低价买回来，赚差价。</dd>
            </div>
          </dl>
        </div>
      </div>

      <div class="callout-warning text-sm">
        <strong>A股市场的限制：</strong>
        A股主要是"单边市"，绝大多数人只能靠做多赚钱。融券做空门槛高（通常需50万资金）、券源少，普通散户很难参与。而在美股、港股及数字货币市场，做多和做空同样方便。
      </div>
    </section>

    <!-- 3. 利润计算与交易成本 -->
    <section class="mb-12">
      <h2 id="profit-and-fees" class="text-lg font-semibold mb-5 text-[var(--vp-c-text-1)]">算账：利润与手续费</h2>

      <div class="rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] p-6">
        <!-- 公式 -->
        <div class="text-center mb-6">
          <div class="text-xs text-[var(--vp-c-text-3)] mb-2">净利润计算公式</div>
          <div class="text-lg font-mono text-[var(--vp-c-text-1)]">
            (卖出价 &minus; 买入价) &times; 股数 &minus; <span class="text-[#ef4444]">总手续费</span>
          </div>
        </div>

        <!-- 手续费明细 -->
        <div class="text-xs text-[var(--vp-c-text-3)] mb-4">交易手续费明细（A股）</div>

        <div class="space-y-0">
          <div class="flex justify-between items-center py-3 border-b border-[var(--vp-c-divider)]">
            <div>
              <span class="text-sm text-[var(--vp-c-text-1)] font-medium">券商佣金</span>
              <span class="text-xs text-[var(--vp-c-text-3)] ml-2">买卖双向</span>
            </div>
            <div class="text-right text-sm text-[var(--vp-c-text-2)]">
              万分之一至万分之三
              <div class="text-xs text-[#ef4444]">不足5元按5元收</div>
            </div>
          </div>
          <div class="flex justify-between items-center py-3 border-b border-[var(--vp-c-divider)]">
            <div>
              <span class="text-sm text-[var(--vp-c-text-1)] font-medium">印花税</span>
              <span class="text-xs text-[var(--vp-c-text-3)] ml-2">仅卖出时收取</span>
            </div>
            <div class="text-right text-sm text-[var(--vp-c-text-2)]">
              千分之0.5
            </div>
          </div>
          <div class="flex justify-between items-center py-3">
            <div>
              <span class="text-sm text-[var(--vp-c-text-1)] font-medium">过户费</span>
              <span class="text-xs text-[var(--vp-c-text-3)] ml-2">买卖双向</span>
            </div>
            <div class="text-right text-sm text-[var(--vp-c-text-2)]">
              万分之一
            </div>
          </div>
        </div>

        <p class="mt-5 text-xs text-[var(--vp-c-text-3)]">
          频繁交易会导致手续费迅速累积，侵蚀本金。这也是为什么强调"克制"的原因。
        </p>
      </div>
    </section>

    <!-- 4. 交易制度 -->
    <section class="mb-12">
      <h2 id="trading-system" class="text-lg font-semibold mb-5 text-[var(--vp-c-text-1)]">A股交易制度</h2>

      <div class="space-y-4">
        <div class="rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] p-5">
          <h3 id="t-plus-1" class="text-sm font-semibold text-[var(--vp-c-text-1)] mb-2">T+1 制度</h3>
          <p class="text-[var(--vp-c-text-2)] text-sm leading-relaxed">
            T 指交易日。今天买入的股票，<strong class="text-[var(--vp-c-text-1)]">最早要到下一个交易日才能卖出</strong>（T+1）。卖出股票后资金当天可用（可继续买入），但要到下一个交易日（T+1）才能提现到银行卡。这与美股、港股的 T+0（当天买卖）不同，A股的 T+1 制度意味着短线交易者当天买入后无法止损，隔夜风险不可忽视。
          </p>
        </div>

        <div class="rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] p-5">
          <h3 id="price-limit" class="text-sm font-semibold text-[var(--vp-c-text-1)] mb-2">涨跌停板制度</h3>
          <p class="text-[var(--vp-c-text-2)] text-sm leading-relaxed mb-3">
            为防止股价过度波动，A股设有每日涨跌幅限制。一旦触及涨跌停价格，当天不再允许以更高（涨停）或更低（跌停）的价格交易。
          </p>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead>
                <tr class="border-b border-[var(--vp-c-divider)]">
                  <th class="py-2 pr-4 text-[var(--vp-c-text-3)] font-normal text-xs">板块</th>
                  <th class="py-2 pr-4 text-[var(--vp-c-text-3)] font-normal text-xs">涨跌幅限制</th>
                  <th class="py-2 text-[var(--vp-c-text-3)] font-normal text-xs">说明</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-[var(--vp-c-divider)]">
                  <td class="py-2 pr-4 text-[var(--vp-c-text-1)]">主板</td>
                  <td class="py-2 pr-4 text-[var(--vp-c-text-2)]">&plusmn;10%</td>
                  <td class="py-2 text-[var(--vp-c-text-2)]">常规股票，ST股为 &plusmn;5%</td>
                </tr>
                <tr class="border-b border-[var(--vp-c-divider)]">
                  <td class="py-2 pr-4 text-[var(--vp-c-text-1)]">创业板</td>
                  <td class="py-2 pr-4 text-[var(--vp-c-text-2)]">&plusmn;20%</td>
                  <td class="py-2 text-[var(--vp-c-text-2)]">代码 300 开头</td>
                </tr>
                <tr>
                  <td class="py-2 pr-4 text-[var(--vp-c-text-1)]">科创板</td>
                  <td class="py-2 pr-4 text-[var(--vp-c-text-2)]">&plusmn;20%</td>
                  <td class="py-2 text-[var(--vp-c-text-2)]">代码 688 开头，前5日无限制</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] p-5">
          <h3 id="trading-hours" class="text-sm font-semibold text-[var(--vp-c-text-1)] mb-2">交易时间</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead>
                <tr class="border-b border-[var(--vp-c-divider)]">
                  <th class="py-2 pr-4 text-[var(--vp-c-text-3)] font-normal text-xs">时段</th>
                  <th class="py-2 pr-4 text-[var(--vp-c-text-3)] font-normal text-xs">时间</th>
                  <th class="py-2 text-[var(--vp-c-text-3)] font-normal text-xs">说明</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-[var(--vp-c-divider)]">
                  <td class="py-2 pr-4 text-[var(--vp-c-text-1)]">集合竞价</td>
                  <td class="py-2 pr-4 text-[var(--vp-c-text-1)] font-mono">9:15 &ndash; 9:25</td>
                  <td class="py-2 text-[var(--vp-c-text-2)]">开盘前撮合，确定开盘价</td>
                </tr>
                <tr class="border-b border-[var(--vp-c-divider)]">
                  <td class="py-2 pr-4 text-[var(--vp-c-text-1)]">连续竞价（上午）</td>
                  <td class="py-2 pr-4 text-[var(--vp-c-text-1)] font-mono">9:30 &ndash; 11:30</td>
                  <td class="py-2 text-[var(--vp-c-text-2)]">正式交易时段</td>
                </tr>
                <tr class="border-b border-[var(--vp-c-divider)]">
                  <td class="py-2 pr-4 text-[var(--vp-c-text-1)]">连续竞价（下午）</td>
                  <td class="py-2 pr-4 text-[var(--vp-c-text-1)] font-mono">13:00 &ndash; 15:00</td>
                  <td class="py-2 text-[var(--vp-c-text-2)]">收盘前3分钟为集合竞价（深市）</td>
                </tr>
                <tr>
                  <td class="py-2 pr-4 text-[var(--vp-c-text-1)]">大宗交易</td>
                  <td class="py-2 pr-4 text-[var(--vp-c-text-1)] font-mono">15:00 &ndash; 15:30</td>
                  <td class="py-2 text-[var(--vp-c-text-2)]">大额交易专用时段</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. 市场板块 -->
    <section class="mb-12">
      <h2 id="market-boards" class="text-lg font-semibold mb-5 text-[var(--vp-c-text-1)]">市场板块区分</h2>

      <div class="overflow-x-auto rounded-lg border border-[var(--vp-c-divider)]">
        <table class="w-full text-left text-sm">
          <thead>
            <tr class="border-b border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)]">
              <th class="py-3 px-4 text-[var(--vp-c-text-3)] font-normal text-xs">板块</th>
              <th class="py-3 px-4 text-[var(--vp-c-text-3)] font-normal text-xs">代码特征</th>
              <th class="py-3 px-4 text-[var(--vp-c-text-3)] font-normal text-xs">门槛</th>
              <th class="py-3 px-4 text-[var(--vp-c-text-3)] font-normal text-xs">特点</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-[var(--vp-c-divider)]">
              <td class="py-3 px-4 text-[var(--vp-c-text-1)] font-medium">主板</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)] font-mono text-xs">60xxxx / 00xxxx</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)]">无特殊门槛</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)]">规模最大的市场，汇集成熟大型企业</td>
            </tr>
            <tr class="border-b border-[var(--vp-c-divider)]">
              <td class="py-3 px-4 text-[var(--vp-c-text-1)] font-medium">创业板</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)] font-mono text-xs">300xxx</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)]">10万资产 + 2年经验</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)]">服务成长型创新创业企业，波动更大</td>
            </tr>
            <tr class="border-b border-[var(--vp-c-divider)]">
              <td class="py-3 px-4 text-[var(--vp-c-text-1)] font-medium">科创板</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)] font-mono text-xs">688xxx</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)]">50万资产 + 2年经验</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)]">聚焦硬科技企业，允许未盈利公司上市</td>
            </tr>
            <tr class="border-b border-[var(--vp-c-divider)]">
              <td class="py-3 px-4 text-[var(--vp-c-text-1)] font-medium">北交所</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)] font-mono text-xs">8xxxxx</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)]">50万资产 + 2年经验</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)]">服务"专精特新"中小企业，流动性较低</td>
            </tr>
            <tr>
              <td class="py-3 px-4 text-[var(--vp-c-text-1)] font-medium">ST 股</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)] font-mono text-xs">名称含 ST / *ST</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)]">需签风险揭示书</td>
              <td class="py-3 px-4 text-[var(--vp-c-text-2)]">财务异常或面临退市风险，涨跌幅 &plusmn;5%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="mt-4 text-xs text-[var(--vp-c-text-3)]">
        新手建议从主板入手，门槛低、流动性好、信息透明。创业版和科创板波动大，需要一定的交易经验后再考虑。
      </p>
    </section>

    <!-- 6. 核心品类 -->
    <section class="mb-12">
      <h2 id="core-categories" class="text-lg font-semibold mb-5 text-[var(--vp-c-text-1)]">核心交易品类</h2>

      <div class="space-y-4">
        <div class="rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] p-5">
          <h3 id="individual-stocks" class="text-sm font-semibold text-[var(--vp-c-text-1)] mb-2">个股</h3>
          <p class="text-[var(--vp-c-text-2)] text-sm leading-relaxed">
            单只上市公司的股票。买个股等于直接投资一家公司，收益和风险都集中在该公司身上。需要对公司的基本面、行业前景有较深了解。适合有时间研究、能承受较大波动的投资者。
          </p>
        </div>

        <div class="rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] p-5">
          <h3 id="indexes" class="text-sm font-semibold text-[var(--vp-c-text-1)] mb-2">指数（大盘）</h3>
          <p class="text-[var(--vp-c-text-2)] text-sm leading-relaxed mb-3">
            指数不是可以直接买卖的商品，而是反映一篮子股票整体表现的统计数字。A股三大核心指数：
          </p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
            <div class="p-3 rounded bg-[var(--vp-c-bg-mute)]">
              <div class="text-[#ef4444] font-semibold mb-1">上证综指</div>
              <div class="text-[var(--vp-c-text-3)] text-xs">上海交易所所有股票的综合走势，俗称"大盘"</div>
            </div>
            <div class="p-3 rounded bg-[var(--vp-c-bg-mute)]">
              <div class="text-[#22c55e] font-semibold mb-1">深证成指</div>
              <div class="text-[var(--vp-c-text-3)] text-xs">深交所 500 只代表性股票，反映深市走势</div>
            </div>
            <div class="p-3 rounded bg-[var(--vp-c-bg-mute)]">
              <div class="text-[var(--vp-c-brand-1)] font-semibold mb-1">沪深300</div>
              <div class="text-[var(--vp-c-text-3)] text-xs">沪深两市 300 只大盘蓝筹股，最能代表A股整体</div>
            </div>
          </div>
        </div>

        <div class="rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] p-5">
          <h3 id="etf" class="text-sm font-semibold text-[var(--vp-c-text-1)] mb-2">ETF &mdash; 交易型开放式指数基金</h3>
          <p class="text-[var(--vp-c-text-2)] text-sm leading-relaxed mb-3">
            ETF 是指数基金的一种，可以像股票一样在交易所买卖。买入一只 ETF 等于买入一篮子股票，实现分散投资。优势是手续费低、透明度高、无需选股。
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div class="p-3 rounded bg-[var(--vp-c-bg-mute)]">
              <div class="text-[var(--vp-c-text-1)] font-medium mb-1">宽基 ETF</div>
              <div class="text-[var(--vp-c-text-3)] text-xs">跟踪大盘指数，如沪深300 ETF、中证500 ETF、创业板 ETF</div>
            </div>
            <div class="p-3 rounded bg-[var(--vp-c-bg-mute)]">
              <div class="text-[var(--vp-c-text-1)] font-medium mb-1">行业 ETF</div>
              <div class="text-[var(--vp-c-text-3)] text-xs">跟踪特定行业指数，如半导体 ETF、新能源 ETF、医药 ETF、白酒 ETF</div>
            </div>
          </div>
        </div>

        <div class="rounded-lg border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] p-5">
          <h3 id="comparison" class="text-sm font-semibold text-[var(--vp-c-text-1)] mb-2">个股 vs 指数 vs ETF vs 行业基金</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead>
                <tr class="border-b border-[var(--vp-c-divider)]">
                  <th class="py-2 pr-3 text-[var(--vp-c-text-3)] font-normal text-xs"></th>
                  <th class="py-2 pr-3 text-[var(--vp-c-text-3)] font-normal text-xs">个股</th>
                  <th class="py-2 pr-3 text-[var(--vp-c-text-3)] font-normal text-xs">指数</th>
                  <th class="py-2 pr-3 text-[var(--vp-c-text-3)] font-normal text-xs">ETF</th>
                  <th class="py-2 text-[var(--vp-c-text-3)] font-normal text-xs">行业基金</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-[var(--vp-c-divider)]">
                  <td class="py-2 pr-3 text-[var(--vp-c-text-3)] text-xs">能否交易</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-1)]">可交易</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-2)]">不可交易</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-1)]">可交易</td>
                  <td class="py-2 text-[var(--vp-c-text-1)]">可交易</td>
                </tr>
                <tr class="border-b border-[var(--vp-c-divider)]">
                  <td class="py-2 pr-3 text-[var(--vp-c-text-3)] text-xs">分散风险</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-2)]">差</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-3)]">&mdash;</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-1)]">好</td>
                  <td class="py-2 text-[var(--vp-c-text-1)]">较好</td>
                </tr>
                <tr class="border-b border-[var(--vp-c-divider)]">
                  <td class="py-2 pr-3 text-[var(--vp-c-text-3)] text-xs">研究难度</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-2)]">高</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-3)]">&mdash;</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-1)]">低</td>
                  <td class="py-2 text-[var(--vp-c-text-2)]">中等</td>
                </tr>
                <tr class="border-b border-[var(--vp-c-divider)]">
                  <td class="py-2 pr-3 text-[var(--vp-c-text-3)] text-xs">手续费</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-2)]">正常</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-3)]">&mdash;</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-1)]">低</td>
                  <td class="py-2 text-[var(--vp-c-text-2)]">中等</td>
                </tr>
                <tr>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-3)] text-xs">适合人群</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-2)]">有研究能力的投资者</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-3)]">仅作参考</td>
                  <td class="py-2 pr-3 text-[var(--vp-c-text-1)]">新手和稳健型投资者</td>
                  <td class="py-2 text-[var(--vp-c-text-2)]">看好某行业但不想选股</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const outlineData = [
  { id: 'trading-rules', title: '交易规则与基础名词', level: 1 },
  { id: 'how-to-make-money', title: '股票是怎么赚钱的？', level: 2 },
  { id: 'long-and-short', title: '必懂的黑话：多与空', level: 2 },
  { id: 'profit-and-fees', title: '算账：利润与手续费', level: 2 },
  { id: 'trading-system', title: 'A股交易制度', level: 2 },
  { id: 't-plus-1', title: 'T+1 制度', level: 3 },
  { id: 'price-limit', title: '涨跌停板制度', level: 3 },
  { id: 'trading-hours', title: '交易时间', level: 3 },
  { id: 'market-boards', title: '市场板块区分', level: 2 },
  { id: 'core-categories', title: '核心交易品类', level: 2 },
  { id: 'individual-stocks', title: '个股', level: 3 },
  { id: 'indexes', title: '指数（大盘）', level: 3 },
  { id: 'etf', title: 'ETF — 交易型开放式指数基金', level: 3 },
  { id: 'comparison', title: '个股 vs 指数 vs ETF', level: 3 }
]
</script>
