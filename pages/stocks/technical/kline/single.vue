<template>
  <div class="single-page">
    <PageOutline :data="outlineData" />

    <h1 id="single-kline">单根K线形态</h1>
    <p class="page-intro">
      单根K线的特殊形态往往蕴含着重要的反转或持续信号，是技术分析中最基础的判断依据。
    </p>

    <div class="card-grid">
      <!-- ==================== 光头大阳线 ==================== -->
      <div id="bald-big-bullish" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">光头大阳线</h2>
          <span class="card-en">Bald Big Bullish Candle</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="baldBullishOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag tag-red">收盘 = 最高</span>
            <span class="tag tag-red">无上影线</span>
            <span class="tag">实体饱满</span>
          </div>
        </div>
        <div class="card-body">
          <p>没有上影线、下影线极短、实体饱满的大阳线，是单根K线中<strong>最强势的看涨信号</strong>，买方从开盘到收盘完全主导市场。</p>
          <ul>
            <li><strong>底部盘整后</strong>：强烈突破信号，入场良机</li>
            <li><strong>上涨途中</strong>：趋势加速，顺势持仓</li>
            <li><strong>高位出现</strong>：警惕放量见顶，次日若低开低走则可能是假突破</li>
          </ul>
        </div>
      </div>

      <!-- ==================== 光头大阴线 ==================== -->
      <div id="bald-big-bearish" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">光头大阴线</h2>
          <span class="card-en">Bald Big Bearish Candle</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="baldBearishOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag tag-green">开盘 = 最高</span>
            <span class="tag tag-green">收盘 = 最低</span>
            <span class="tag tag-green">无上下影线</span>
          </div>
        </div>
        <div class="card-body">
          <p>没有上下影线、实体饱满的大阴线，是单根K线中<strong>最强势的看跌信号</strong>，卖方从开盘到收盘完全主导市场，价格一路被压低。</p>
          <ul>
            <li><strong>顶部盘整后</strong>：强烈见顶信号，应考虑离场</li>
            <li><strong>下跌途中</strong>：趋势加速，空方力量强劲，不宜抄底</li>
            <li><strong>低位出现</strong>：可能是恐慌性抛售的尾声，次日若高开高走则可能是最后一跌</li>
          </ul>
        </div>
      </div>

      <!-- ==================== 大阳上影线 ==================== -->
      <div id="big-bullish-upper-shadow" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">大阳上影线</h2>
          <span class="card-en">Big Bullish with Upper Shadow</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="bigBullishUpperShadowOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag tag-red">收盘 &gt; 开盘</span>
            <span class="tag">上影线较长</span>
            <span class="tag">实体饱满</span>
          </div>
        </div>
        <div class="card-body">
          <p>实体饱满、上影线较长的阳线，表明多方盘中曾大幅推高股价，但遭遇空方强力反扑，收盘回落至最高价下方，<strong>上影线越长上方压力越大</strong>。</p>
          <ul>
            <li><strong>上涨高位出现</strong>：多空分歧加剧，上方抛压沉重，可能短期见顶，应减仓观望</li>
            <li><strong>底部盘整后</strong>：买方试探性进攻，上影线为试盘痕迹，若次日放量突破上影线高点则确认强势</li>
            <li><strong>上升途中</strong>：主力拉升过程中的洗盘信号，上影线清洗浮筹，关注后续能否收复上影线</li>
          </ul>
        </div>
      </div>

      <!-- ==================== 大阴上影线 ==================== -->
      <div id="big-bearish-upper-shadow" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">大阴上影线</h2>
          <span class="card-en">Big Bearish with Upper Shadow</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="bigBearishUpperShadowOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag tag-green">收盘 &lt; 开盘</span>
            <span class="tag">上影线较长</span>
            <span class="tag">实体饱满</span>
          </div>
        </div>
        <div class="card-body">
          <p>实体饱满、上影线较长的阴线，表明空方主导但多方盘中曾发起反击推高价格，最终被空方压制回落，<strong>上影线越长说明多空争夺越激烈而空方胜出</strong>。</p>
          <ul>
            <li><strong>上涨高位出现</strong>：多空激烈博弈后空方胜出，强烈的见顶反转信号，应及时离场</li>
            <li><strong>下跌途中</strong>：多方反弹失败，空头趋势延续，上影线确认上方压力，不宜抄底</li>
            <li><strong>低位出现</strong>：空方虽胜但多方已有反抗迹象，若次日放量阳线反包则可能是最后一跌</li>
          </ul>
        </div>
      </div>

      <!-- ==================== 小阳线 ==================== -->
      <div id="small-bullish" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">小阳线</h2>
          <span class="card-en">Small Bullish Candle</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="smallBullishOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag tag-red">收盘 &gt; 开盘</span>
            <span class="tag">实体较小</span>
            <span class="tag">影线短</span>
          </div>
        </div>
        <div class="card-body">
          <p>实体较小的阳线，表示多方略占优势但力度有限，<strong>单独出现时信号意义不强</strong>，需结合位置和后续K线综合判断。</p>
          <ul>
            <li><strong>上涨途中</strong>：多方稳步推进但力量温和，趋势健康可持续，可继续持仓</li>
            <li><strong>下跌途中</strong>：空方力量衰减、多方开始试探性反击，可能是止跌企稳的早期信号</li>
            <li><strong>盘整区间</strong>：多空胶着，方向不明，宜观望等待突破确认</li>
          </ul>
        </div>
      </div>

      <!-- ==================== 小阴线 ==================== -->
      <div id="small-bearish" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">小阴线</h2>
          <span class="card-en">Small Bearish Candle</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="smallBearishOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag tag-green">收盘 &lt; 开盘</span>
            <span class="tag">实体较小</span>
            <span class="tag">影线短</span>
          </div>
        </div>
        <div class="card-body">
          <p>实体较小的阴线，表示空方略占优势但压制有限，<strong>单独出现时信号意义不强</strong>，需结合位置和后续K线综合判断。</p>
          <ul>
            <li><strong>下跌途中</strong>：空方稳步压制但力量温和，趋势可能延续但速度不会太快</li>
            <li><strong>上涨途中</strong>：正常的短线回调，多方主力休整而非转势，不必恐慌</li>
            <li><strong>盘整区间</strong>：多空胶着，方向不明，宜观望等待突破确认</li>
          </ul>
        </div>
      </div>

      <!-- ==================== 上影小阳线 ==================== -->
      <div id="small-bullish-upper-shadow" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">上影小阳线</h2>
          <span class="card-en">Small Bullish with Upper Shadow</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="smallBullishUpperShadowOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag tag-red">收盘 &gt; 开盘</span>
            <span class="tag">实体较小</span>
            <span class="tag">上影线较长</span>
          </div>
        </div>
        <div class="card-body">
          <p>实体较小、上影线较长的阳线，表明多方盘中曾试图上攻但被空方压制回落，<strong>上影线越长说明上方阻力越大</strong>，收盘仅微幅收涨。</p>
          <ul>
            <li><strong>上涨高位出现</strong>：多方上攻乏力，上方抛压明显，是见顶预警信号，应减仓</li>
            <li><strong>下跌途中</strong>：多方反击失败，空方继续主导，趋势大概率延续下跌</li>
            <li><strong>盘整区间</strong>：多方试探上方压力位，次日若放量阳线突破上影线高点则转多</li>
          </ul>
        </div>
      </div>

      <!-- ==================== 上影小阴线 ==================== -->
      <div id="small-bearish-upper-shadow" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">上影小阴线</h2>
          <span class="card-en">Small Bearish with Upper Shadow</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="smallBearishUpperShadowOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag tag-green">收盘 &lt; 开盘</span>
            <span class="tag">实体较小</span>
            <span class="tag">上影线较长</span>
          </div>
        </div>
        <div class="card-body">
          <p>实体较小、上影线较长的阴线，表明多方盘中曾发起反击推高价格，但遭遇空方强力打压后回落收阴，<strong>上影线越长说明多空争夺越激烈而空方胜出</strong>。</p>
          <ul>
            <li><strong>上涨高位出现</strong>：多空博弈后空方胜出，强烈的见顶反转信号，应及时离场</li>
            <li><strong>下跌途中</strong>：多方反弹被迅速镇压，空头趋势强劲，不宜抄底</li>
            <li><strong>低位出现</strong>：多空分歧加大，若次日出现大阳线反包则可能形成底部反转</li>
          </ul>
        </div>
      </div>

      <!-- ==================== 锤子线 ==================== -->
      <div id="hammer" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">锤子线</h2>
          <span class="card-en">Hammer</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="hammerOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag tag-red">收盘 &gt; 开盘</span>
            <span class="tag">实体很小</span>
            <span class="tag">下影线极长</span>
            <span class="tag">无上影线</span>
          </div>
        </div>
        <div class="card-body">
          <p>实体很小、下影线极长（通常为实体的2倍以上）、几乎没有上影线的K线形态。实体颜色可红可绿，但阳线实体信号更强。锤子线出现于<strong>下跌趋势末端</strong>，是经典的反转看涨信号，形似锤子落地。</p>
          <ul>
            <li><strong>下跌低位出现</strong>：强烈的底部反转信号，下影线越长反转力度越大，次日若高开高走确认反转</li>
            <li><strong>下影线长度</strong>：下影线至少为实体的2倍，越长表示多方反击力度越强</li>
            <li><strong>次日确认</strong>：锤子线次日若收阳线且收盘价高于锤子线收盘价，则反转信号确认</li>
          </ul>
        </div>
      </div>

      <!-- ==================== 倒锤子阴线 ==================== -->
      <div id="inverted-hammer" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">倒锤子阴线</h2>
          <span class="card-en">Inverted Hammer (Bearish)</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="invertedHammerOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag tag-green">收盘 &lt; 开盘</span>
            <span class="tag">实体很小</span>
            <span class="tag">上影线极长</span>
            <span class="tag">无下影线</span>
          </div>
        </div>
        <div class="card-body">
          <p>实体很小、上影线极长（通常为实体的2倍以上）、几乎没有下影线的阴线形态。倒锤子阴线出现于<strong>下跌趋势末端</strong>，是看涨反转信号，虽然当日空方略占优势（收阴），但极长的上影线说明多方曾发起强力反击，<strong>多方反攻意图明显</strong>。</p>
          <ul>
            <li><strong>下跌低位出现</strong>：多方试探性进攻的信号，虽然被空方压制回落收阴，但上影线越长说明多方攻击意愿越强</li>
            <li><strong>与流星线的区别</strong>：倒锤子阴线在低位，是反转看涨信号；流星线在高位，是见顶看跌信号，两者形态相似但位置相反</li>
            <li><strong>次日确认</strong>：倒锤子阴线次日若收大阳线且收盘价高于倒锤子阴线最高价，则反转信号确认</li>
          </ul>
        </div>
      </div>
      <!-- ==================== T字线 ==================== -->
      <div id="dragonfly-doji" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">T字线</h2>
          <span class="card-en">Dragonfly Doji</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="dragonflyDojiOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag">开盘 = 收盘</span>
            <span class="tag">无上影线</span>
            <span class="tag">下影线极长</span>
          </div>
        </div>
        <div class="card-body">
          <p>开盘价与收盘价相同（或极为接近）、没有上影线、下影线极长的K线形态，因形似字母"T"而得名。T字线出现于<strong>下跌趋势末端</strong>，是强烈的看涨反转信号——盘中价格曾被大幅打压，但多方强力反攻将价格拉回开盘价，<strong>下方支撑极为强劲</strong>。</p>
          <ul>
            <li><strong>下跌低位出现</strong>：强烈的底部反转信号，下影线越长多方反击力度越强，次日若高开高走确认反转</li>
            <li><strong>上涨途中回调出现</strong>：回调结束信号，下方支撑确认，可加仓</li>
            <li><strong>高位出现</strong>：需警惕，可能是主力诱多出货，次日若低开低走则应及时离场</li>
          </ul>
        </div>
      </div>

      <!-- ==================== 倒T字线 ==================== -->
      <div id="gravestone-doji" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">倒T字线</h2>
          <span class="card-en">Gravestone Doji</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="gravestoneDojiOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag">开盘 = 收盘</span>
            <span class="tag">上影线极长</span>
            <span class="tag">无下影线</span>
          </div>
        </div>
        <div class="card-body">
          <p>开盘价与收盘价相同（或极为接近）、没有下影线、上影线极长的K线形态，因形似倒写的字母"T"而得名。倒T字线出现于<strong>上涨趋势末端</strong>，是强烈的看跌反转信号——盘中价格曾被大幅推高，但空方强力反扑将价格压回开盘价，<strong>上方抛压极为沉重</strong>。</p>
          <ul>
            <li><strong>上涨高位出现</strong>：强烈的见顶反转信号，上影线越长空方打压力度越强，次日若低开低走确认反转</li>
            <li><strong>下跌途中反弹出现</strong>：反弹结束信号，上方压力确认，应继续看空</li>
            <li><strong>低位出现</strong>：需警惕，可能是主力诱空，次日若高开高走则可能是最后一跌</li>
          </ul>
        </div>
      </div>

      <!-- ==================== 大十字线 ==================== -->
      <div id="long-legged-doji" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">大十字线</h2>
          <span class="card-en">Long-Legged Doji</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="longLeggedDojiOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag">开盘 = 收盘</span>
            <span class="tag">上影线长</span>
            <span class="tag">下影线长</span>
            <span class="tag">振幅极大</span>
          </div>
        </div>
        <div class="card-body">
          <p>开盘价与收盘价相同（或极为接近）、上下影线均很长的十字星形态。大十字线是<strong>多空剧烈博弈</strong>的极端体现——盘中双方都曾大幅推进，但最终势均力敌回到起点，是<strong>趋势即将转折的重要信号</strong>。</p>
          <ul>
            <li><strong>上涨高位出现</strong>：多方攻击乏力、空方强力反扑，见顶反转信号，应及时减仓</li>
            <li><strong>下跌低位出现</strong>：空方打压力竭、多方强力反击，见底反转信号，应关注次日确认</li>
            <li><strong>盘整区间出现</strong>：多空分歧达到极致，即将选择方向，振幅越大、影线越长，突破力度越强</li>
          </ul>
        </div>
      </div>

      <!-- ==================== 一字线 ==================== -->
      <div id="single-price-doji" class="kline-card">
        <div class="card-header">
          <h2 class="card-title">一字线</h2>
          <span class="card-en">Single-Price Candle</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="singlePriceDojiOption" class="card-chart" :height="200" :min-height="200"/>
          <div class="chart-tags">
            <span class="tag">开盘 = 最高 = 最低 = 收盘</span>
            <span class="tag">无实体无影线</span>
            <span class="tag">极端行情</span>
          </div>
        </div>
        <div class="card-body">
          <p>开盘价、最高价、最低价、收盘价完全相同的极端K线形态，<strong>全天没有任何价格波动</strong>。在A股市场中，一字线通常出现在涨停板或跌停板，表示市场情绪极度一致，买盘或卖盘拥堵在涨跌停价格上，全天无法成交。</p>
          <ul>
            <li><strong>一字涨停</strong>：买盘强势封板、全天无卖盘松动，极度看涨信号，次日大概率继续高开</li>
            <li><strong>一字跌停</strong>：卖盘强势封板、全天无买盘介入，极度看跌信号，次日大概率继续低开</li>
            <li><strong>连续一字板</strong>：涨停代表主力高度控盘，跌停代表重大利空持续发酵，均不宜盲目参与</li>
          </ul>
        </div>
      </div>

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
  { id: 'single-kline', title: '单根K线形态', level: 1 },
  { id: 'bald-big-bullish', title: '光头大阳线', level: 2 },
  { id: 'bald-big-bearish', title: '光头大阴线', level: 2 },
  { id: 'big-bullish-upper-shadow', title: '大阳上影线', level: 2 },
  { id: 'big-bearish-upper-shadow', title: '大阴上影线', level: 2 },
  { id: 'small-bullish', title: '小阳线', level: 2 },
  { id: 'small-bearish', title: '小阴线', level: 2 },
  { id: 'small-bullish-upper-shadow', title: '上影小阳线', level: 2 },
  { id: 'small-bearish-upper-shadow', title: '上影小阴线', level: 2 },
  { id: 'hammer', title: '锤子线', level: 2 },
  { id: 'inverted-hammer', title: '倒锤子阴线', level: 2 },
  { id: 'dragonfly-doji', title: 'T字线', level: 2 },
  { id: 'gravestone-doji', title: '倒T字线', level: 2 },
  { id: 'long-legged-doji', title: '大十字线', level: 2 },
  { id: 'single-price-doji', title: '一字线', level: 2 },

]

const klineLabelMap: Record<number, string> = { 0: '光头大阳线' }
const bearishLabelMap: Record<number, string> = { 0: '光头大阴线' }
const bigBullishUpperShadowLabelMap: Record<number, string> = { 0: '大阳上影线' }
const bigBearishUpperShadowLabelMap: Record<number, string> = { 0: '大阴上影线' }
const smallBullishLabelMap: Record<number, string> = { 0: '小阳线' }
const smallBearishLabelMap: Record<number, string> = { 0: '小阴线' }
const smallBullishUpperShadowLabelMap: Record<number, string> = { 0: '上影小阳线' }
const smallBearishUpperShadowLabelMap: Record<number, string> = { 0: '上影小阴线' }
const hammerLabelMap: Record<number, string> = { 0: '锤子线' }
const invertedHammerLabelMap: Record<number, string> = { 0: '倒锤子阴线' }
const dragonflyDojiLabelMap: Record<number, string> = { 0: 'T字线' }
const gravestoneDojiLabelMap: Record<number, string> = { 0: '倒T字线' }
const longLeggedDojiLabelMap: Record<number, string> = { 0: '大十字线' }
const singlePriceDojiLabelMap: Record<number, string> = { 0: '一字线' }

// ---- 光头大阳线 ----
const baldBullishData = {
  dates: ['2026-06-03'],
  // ECharts candlestick: [open, close, high, low]
  ohlc: [[98, 106, 106, 97.8]],
}

const baldBullishOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      // ECharts candlestick tooltip 传入: [dataIndex, open, close, high, low]
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = klineLabelMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: baldBullishData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      scale: true,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: baldBullishData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})

// ---- 大阳上影线 ----
const bigBullishUpperShadowData = {
  dates: ['2026-06-03'],
  // ECharts candlestick: [open, close, high, low]
  ohlc: [[100, 106, 112, 99.5]],
}

const bigBullishUpperShadowOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = bigBullishUpperShadowLabelMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: bigBullishUpperShadowData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      scale: true,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: bigBullishUpperShadowData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})

// ---- 大阴上影线 ----
const bigBearishUpperShadowData = {
  dates: ['2026-06-03'],
  // ECharts candlestick: [open, close, high, low]
  ohlc: [[106, 100, 112, 99.5]],
}

const bigBearishUpperShadowOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = bigBearishUpperShadowLabelMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: bigBearishUpperShadowData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      scale: true,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: bigBearishUpperShadowData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})

// ---- 小阳线 ----
const smallBullishData = {
  dates: ['2026-06-03'],
  ohlc: [[100, 106, 109, 96]],
}

const smallBullishOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = smallBullishLabelMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: smallBullishData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      min: 80,
      max: 130,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: smallBullishData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})

// ---- 小阴线 ----
const smallBearishData = {
  dates: ['2026-06-03'],
  ohlc: [[104, 102, 105, 101]],
}

const smallBearishOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = smallBearishLabelMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: smallBearishData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      min: 95,
      max: 110,
      scale: true,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: smallBearishData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})

// ---- 上影小阳线 ----
const smallBullishUpperShadowData = {
  dates: ['2026-06-03'],
  ohlc: [[100, 104, 120, 92.5]],
}

const smallBullishUpperShadowOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = smallBullishUpperShadowLabelMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: smallBullishUpperShadowData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      min: 50,
      max: 150,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: smallBullishUpperShadowData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})

// ---- 上影小阴线 ----
const smallBearishUpperShadowData = {
  dates: ['2026-06-03'],
  ohlc: [[110, 100, 130, 93.5]],
}

const smallBearishUpperShadowOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = smallBearishUpperShadowLabelMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: smallBearishUpperShadowData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      min: 50,
      max: 150,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: smallBearishUpperShadowData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})

// ---- 光头大阴线 ----
const baldBearishData = {
  dates: ['2026-06-03'],
  ohlc: [[106, 98, 106, 98]],
}

const baldBearishOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = bearishLabelMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: baldBearishData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      scale: true,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: baldBearishData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})

// ---- 锤子线 ----
const hammerData = {
  dates: ['2026-06-03'],
  ohlc: [[102, 104, 104.5, 90]],
}

const hammerOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = hammerLabelMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: hammerData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      min: 80,
      max: 120,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: hammerData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})

// ---- 倒锤子线 ----
const invertedHammerData = {
  dates: ['2026-06-03'],
  ohlc: [[92, 90, 104, 89.5]],
}

const invertedHammerOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = invertedHammerLabelMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: invertedHammerData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      min: 80,
      max: 120,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: invertedHammerData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})

// ---- T字线 ----
const dragonflyDojiData = {
  dates: ['2026-06-03'],
  ohlc: [[100, 100, 100, 88]],
}

const dragonflyDojiOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = dragonflyDojiLabelMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: dragonflyDojiData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      min: 80,
      max: 115,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: dragonflyDojiData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})

// ---- 倒T字线 ----
const gravestoneDojiData = {
  dates: ['2026-06-03'],
  ohlc: [[100, 100, 112, 100]],
}

const gravestoneDojiOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = gravestoneDojiLabelMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: gravestoneDojiData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      min: 90,
      max: 125,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: gravestoneDojiData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})

// ---- 大十字线 ----
const longLeggedDojiData = {
  dates: ['2026-06-03'],
  ohlc: [[100, 100, 112, 88]],
}

const longLeggedDojiOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = longLeggedDojiLabelMap[item.dataIndex] || ''
        const up = d[2] >= d[1]
        const c = up ? '#ef4444' : '#22c55e'
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> <span style="color:${c};font-weight:bold">${d[2].toFixed(2)}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: longLeggedDojiData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      min: 80,
      max: 125,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: longLeggedDojiData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})

// ---- 一字线 ----
const singlePriceDojiData = {
  dates: ['2026-06-03'],
  ohlc: [[100, 100, 100, 100]],
}

const singlePriceDojiOption = computed(() => {
  const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
  const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
  const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
  const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
  const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
  const labelColor = isDark.value ? '#f5b82e' : '#b45309'

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
      backgroundColor: bg,
      borderColor: isDark.value ? '#334155' : '#e2e8f0',
      textStyle: { color: textColor, fontSize: 12 },
      formatter: (params: any) => {
        const item = params[0]
        const d = item.data
        const label = singlePriceDojiLabelMap[item.dataIndex] || ''
        return `
          <div style="font-size:12px;line-height:1.9;min-width:150px">
            <strong style="font-size:13px">${item.axisValue}</strong>
            <span style="color:${labelColor};margin-left:6px;font-size:11px">${label}</span><br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">开盘</span> ${d[1].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">收盘</span> ${d[2].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最高</span> ${d[3].toFixed(2)}<br/>
            <span style="display:inline-block;width:36px;color:#94a3b8">最低</span> ${d[4].toFixed(2)}
          </div>
        `
      },
    },
    grid: { left: '12%', right: '5%', top: '12%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: singlePriceDojiData.dates,
      axisLine: { lineStyle: { color: axisLineColor } },
      axisTick: { show: false },
      axisLabel: { color: axisLabelColor, fontSize: 11 },
    },
    yAxis: {
      min: 95,
      max: 105,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: splitColor } },
      axisLabel: { color: axisLabelColor, fontSize: 10 },
    },
    series: [{
      type: 'candlestick',
      data: singlePriceDojiData.ohlc,
      itemStyle: {
        color: '#ef4444',
        color0: '#22c55e',
        borderColor: '#ef4444',
        borderColor0: '#22c55e',
      },
      barWidth: '8%',
    }],
  }
})
</script>

<style scoped>
.card-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 2rem;
}
@media (max-width: 960px) {
  .card-grid { grid-template-columns: 1fr; }
}

.kline-card {
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
  transition: border-color 0.25s, box-shadow 0.25s;
}
.kline-card:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 1px var(--vp-c-brand-soft);
}

.card-header {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  padding: 1.25rem 1.5rem 0;
}
.card-title {
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0;
  color: var(--vp-c-text-1);
}
.card-en {
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
}

.card-chart-wrap { padding: 0 0.75rem; }
.card-chart { height: 140px; }

.chart-tags {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 0.25rem;
}
.tag {
  font-size: 0.72rem;
  padding: 0.12rem 0.5rem;
  border-radius: 4px;
  background: var(--vp-c-bg-mute);
  color: var(--vp-c-text-3);
}
.tag-red {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.08);
}
:global(.light) .tag-red { background: rgba(239, 68, 68, 0.06); }

.tag-green {
  color: #22c55e;
  background: rgba(34, 197, 94, 0.08);
}
:global(.light) .tag-green { background: rgba(34, 197, 94, 0.06); }

.card-body {
  padding: 0.75rem 1.5rem 1.25rem;
  font-size: 0.9rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
.card-body p { margin: 0 0 0.6rem; }
.card-body ul {
  padding-left: 1.1rem;
  margin: 0;
  list-style: none;
}
.card-body li {
  position: relative;
  margin-bottom: 0.35rem;
}
.card-body li::before {
  content: '';
  position: absolute;
  left: -1rem;
  top: 0.55em;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
}
</style>
