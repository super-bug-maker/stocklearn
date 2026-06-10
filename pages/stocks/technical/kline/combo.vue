<template>
  <div class="combo-page">
    <PageOutline :data="outlineData" />

    <h1 id="combo-patterns">K线组合形态</h1>
    <p class="page-intro">
      多根K线的组合能提供比单根K线更可靠的信号，是判断趋势反转和持续的重要依据。本文涵盖<strong>两根K线、三根K线及多根K线组合形态</strong>，附带形态特征、市场含义和实操参考。
    </p>

    <!-- ==================== 两根K线组合 ==================== -->
    <h2 id="two-kline">两根K线组合</h2>
    <p>两根K线的位置关系和实体对比，能揭示多空力量的短期转换。</p>

    <h3 id="two-bullish">看涨组合</h3>
    <div class="card-grid">
      <!-- 曙光初现 -->
      <div id="shu-guang-chu-xian" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">曙光初现</h4>
          <span class="card-en">Piercing Pattern</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="shuGuangChuXianOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-green">前: 大阴线</span>
            <span class="tag tag-red">后: 阳线深入阴线实体一半以上</span>
          </div>
        </div>
        <div class="card-body">
          <p>前一根<strong>大阴线</strong>，后一根<strong>阳线深入阴线实体一半以上</strong>。下跌动能衰减，多头开始反击，是见底反弹信号。</p>
          <ul>
            <li><strong>下跌低位出现</strong>：强烈的趋势反转信号，阳线实体切入越深，反转力度越大</li>
            <li><strong>确认条件</strong>：次日若继续收阳，则底部确认，可逐步建仓</li>
            <li><strong>量能配合</strong>：第二根阳线放量则信号更可靠</li>
          </ul>
        </div>
      </div>

      <!-- 好友反攻 -->
      <div id="hao-you-fan-gong" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">好友反攻</h4>
          <span class="card-en">Bullish Meeting Line</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="haoYouFanGongOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-green">前: 大阴线</span>
            <span class="tag tag-red">后: 阳线收盘接近前日收盘</span>
          </div>
        </div>
        <div class="card-body">
          <p>前一根大阴线，后一根阳线<strong>收盘价与前一日收盘价接近</strong>。下跌暂缓，弱反弹信号，可靠性低于曙光初现。</p>
          <ul>
            <li><strong>信号强度</strong>：弱于曙光初现，仅表示空方打压暂停，需次日确认</li>
            <li><strong>操作建议</strong>：不宜单独作为买入依据，需配合其他指标确认</li>
          </ul>
        </div>
      </div>

      <!-- 身怀六甲 -->
      <div id="shen-huai-liu-jia" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">身怀六甲（孕线）</h4>
          <span class="card-en">Harami / Pregnancy</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="shenHuaiLiuJiaOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag">前: 长实体K线</span>
            <span class="tag">后: 小K线完全包在前一根实体内</span>
          </div>
        </div>
        <div class="card-body">
          <p>第一根长实体K线，第二根K线<strong>实体和影线完全包裹在前一根实体内部</strong>。市场情绪收敛，原有趋势放缓；低位孕线易反转上涨。</p>
          <ul>
            <li><strong>低位出现</strong>：下跌动能衰竭，多头酝酿反击，是潜在的底部反转信号</li>
            <li><strong>高位出现</strong>：上涨动能衰竭，多头乏力，是潜在的顶部反转信号（高位孕线）</li>
            <li><strong>第二根越小越好</strong>：第二根K线实体越小，说明原有趋势力量越弱</li>
          </ul>
        </div>
      </div>

      <!-- 穿头破脚（阳包阴） -->
      <div id="yang-bao-yin" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">穿头破脚（阳包阴）</h4>
          <span class="card-en">Bullish Engulfing</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="yangBaoYinOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-green">前: 阴线</span>
            <span class="tag tag-red">后: 阳线实体完全包住前阴</span>
          </div>
        </div>
        <div class="card-body">
          <p>第二根阳线实体<strong>完全包住前一根阴线实体</strong>（最高更高、最低更低）。典型强势反转，低位出现见底信号极强。</p>
          <ul>
            <li><strong>低位出现</strong>：强烈的底部反转信号，阳线实体越大反转力度越强</li>
            <li><strong>量能配合</strong>：第二根阳线放量突破，确认多头强势反击</li>
            <li><strong>与曙光初现区别</strong>：曙光初现阳线仅切入阴线一半以上，阳包阴完全吞没阴线，信号更强</li>
          </ul>
        </div>
      </div>

      <!-- 平底形态 -->
      <div id="ping-di-xing-tai" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">平底形态</h4>
          <span class="card-en">Flat Bottom</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="pingDiXingTaiOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-green">前: 阴线</span>
            <span class="tag tag-red">后: 阳线、最低价与前日持平</span>
          </div>
        </div>
        <div class="card-body">
          <p>两根K线的<strong>最低价相同或极为接近</strong>，形成水平底部支撑。空方两次打压均未创出新低，支撑有效，后市看涨。</p>
          <ul>
            <li><strong>下跌低位出现</strong>：两次下探同一价位均获支撑，说明该位置有强力买盘防守，是见底信号</li>
            <li><strong>第二根收阳为佳</strong>：阳线说明多方已开始反击，信号强于第二根收阴或十字星</li>
            <li><strong>确认条件</strong>：次日若继续收阳且放量，则底部确认，可入场做多</li>
          </ul>
        </div>
      </div>

      <!-- 旭日东升 -->
      <div id="xu-ri-dong-sheng" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">旭日东升</h4>
          <span class="card-en">Bullish Rising Sun</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="xuRiDongShengOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-green">前: 光头大阴线</span>
            <span class="tag tag-red">后: 光头阳线、开于前阴实体中部</span>
            <span class="tag tag-red">收盘高于前阴开盘</span>
          </div>
        </div>
        <div class="card-body">
          <p>前一根<strong>光头大阴线</strong>（无影线），后一根<strong>光头阳线</strong>（无影线），阳线开盘价位于前阴实体中部附近，<strong>收盘价高于前一根阴线的开盘价</strong>。买方力量完全收复前一日失地，是两根K线看涨组合中<strong>信号最强的反转形态</strong>。</p>
          <ul>
            <li><strong>下跌低位出现</strong>：最强烈的底部反转信号之一，阳线收盘越高反转力度越大</li>
            <li><strong>与曙光初现区别</strong>：曙光初现阳线仅切入阴线实体一半以上，旭日东升阳线开盘即位于阴线实体中部、收盘完全超越前阴开盘价，信号更强</li>
            <li><strong>确认条件</strong>：次日若继续放量收阳，底部确认，可积极做多</li>
          </ul>
        </div>
      </div>
    </div>

    <h3 id="two-bearish">看跌组合</h3>
    <div class="card-grid">
      <!-- 乌云盖顶 -->
      <div id="wu-yun-gai-ding" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">乌云盖顶</h4>
          <span class="card-en">Dark Cloud Cover</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="wuYunGaiDingOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-red">前: 大阳线</span>
            <span class="tag tag-green">后: 阴线深入阳线实体一半以上</span>
          </div>
        </div>
        <div class="card-body">
          <p>前一根<strong>大阳线</strong>，后一根<strong>阴线深入阳线实体一半以上</strong>。上涨乏力，空头发力，见顶回落信号。</p>
          <ul>
            <li><strong>上涨高位出现</strong>：强烈的顶部反转信号，阴线切入越深，反转力度越大</li>
            <li><strong>确认条件</strong>：次日若继续收阴，则顶部确认，应及时减仓</li>
            <li><strong>量能配合</strong>：第二根阴线放量则下跌信号更可靠</li>
          </ul>
        </div>
      </div>

      <!-- 淡友反攻 -->
      <div id="dan-you-fan-gong" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">淡友反攻</h4>
          <span class="card-en">Bearish Meeting Line</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="danYouFanGongOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-red">前: 大阳线</span>
            <span class="tag tag-green">后: 阴线收盘接近前日收盘</span>
          </div>
        </div>
        <div class="card-body">
          <p>前一根大阳线，后一根阴线<strong>收盘价贴近前一日收盘价</strong>。上涨停滞，短期走弱，信号偏弱。</p>
          <ul>
            <li><strong>信号强度</strong>：弱于乌云盖顶，仅表示多方上攻暂停，需次日确认</li>
            <li><strong>操作建议</strong>：不宜单独作为卖出依据，需结合位置和其他指标综合判断</li>
          </ul>
        </div>
      </div>

      <!-- 阴包阳 -->
      <div id="yin-bao-yang" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">阴包阳（穿头破脚）</h4>
          <span class="card-en">Bearish Engulfing</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="yinBaoYangOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-red">前: 阳线</span>
            <span class="tag tag-green">后: 阴线实体完全包住前阳</span>
          </div>
        </div>
        <div class="card-body">
          <p>第二根阴线实体<strong>完全包住前一根阳线实体</strong>（最高更高、最低更低）。高位强势反转，下跌概率大。</p>
          <ul>
            <li><strong>高位出现</strong>：强烈的顶部反转信号，空方完全压制多方，应及时离场</li>
            <li><strong>量能配合</strong>：第二根阴线放量下跌，确认空头强势主导</li>
            <li><strong>与乌云盖顶区别</strong>：阴包阳完全吞没阳线，信号比乌云盖顶更强</li>
          </ul>
        </div>
      </div>

      <!-- 高位孕线 -->
      <div id="gao-wei-yun-xian" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">高位孕线</h4>
          <span class="card-en">High-Price Harami</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="gaoWeiYunXianOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-red">前: 长阳线</span>
            <span class="tag">后: 小K线在阳线实体内</span>
          </div>
        </div>
        <div class="card-body">
          <p>出现在上涨末端，长阳线后收小K线，<strong>多头乏力，趋势即将反转</strong>。</p>
          <ul>
            <li><strong>位置关键</strong>：必须出现在连续上涨之后，而非盘整区间</li>
            <li><strong>第二根越小越危险</strong>：小K线（尤其是十字星）表示多头完全丧失上攻动力</li>
            <li><strong>确认条件</strong>：次日若收阴线跌破孕线最低价，则顶部确认</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- ==================== 三根K线经典组合 ==================== -->
    <h2 id="three-kline">三根K线经典组合</h2>
    <p>三根K线组合比两根K线组合<strong>信号可靠性更高</strong>，是技术分析中最常用的反转和持续判断依据。</p>

    <h3 id="three-bullish">看涨形态</h3>
    <div class="card-grid">
      <!-- 早晨之星 -->
      <div id="zao-chen-zhi-xing" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">早晨之星（启明星）</h4>
          <span class="card-en">Morning Star</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="zaoChenZhiXingOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-green">大阴线</span>
            <span class="tag">十字星/小K线</span>
            <span class="tag tag-red">大阳线</span>
          </div>
        </div>
        <div class="card-body">
          <p>标准三段式：<strong>大阴线 → 十字星/小K线 → 大阳线</strong>。空方释放完毕 → 多空分歧 → 多头反攻，经典的<strong>底部反转形态</strong>，出现在下跌末端信号极强。</p>
          <ul>
            <li><strong>中间星线</strong>：理想的早晨之星中间为十字星，跳空低开更佳，表示空方动能已尽</li>
            <li><strong>第三根阳线</strong>：阳线实体越大、收盘越高，反转信号越强</li>
            <li><strong>确认条件</strong>：次日若继续收阳，则底部反转确认，是较好的入场时机</li>
          </ul>
        </div>
      </div>

      <!-- 红三兵 -->
      <div id="hong-san-bing" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">红三兵</h4>
          <span class="card-en">Three White Soldiers</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="hongSanBingOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-red">连续三根阳线</span>
            <span class="tag">实体依次抬高</span>
            <span class="tag">影线短小</span>
          </div>
        </div>
        <div class="card-body">
          <p>连续三根<strong>稳步向上的小阳线</strong>，实体依次抬高，影线短小。多方循序渐进发力，趋势由跌转涨，上涨趋势正式开启。</p>
          <ul>
            <li><strong>理想形态</strong>：每根阳线开盘价在前一日实体中部附近，收盘价接近当日最高</li>
            <li><strong>若阳线实体突然放大</strong>：谨防短期冲高回落，可能是加速赶顶</li>
            <li><strong>量能配合</strong>：温和放量最佳，突然巨量需警惕</li>
          </ul>
        </div>
      </div>

      <!-- 多方炮 -->
      <div id="duo-fang-pao" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">两阳夹一阴（多方炮）</h4>
          <span class="card-en">Bullish Engulfing Trio</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="duoFangPaoOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-red">阳线</span>
            <span class="tag tag-green">小阴线</span>
            <span class="tag tag-red">阳线</span>
            <span class="tag">重心上移</span>
          </div>
        </div>
        <div class="card-body">
          <p>阳线 → 阴线 → 阳线，中间阴线实体短小，<strong>整体重心上移</strong>。上涨途中短暂洗盘，清洗浮筹后继续上行，属于<strong>趋势持续信号</strong>。</p>
          <ul>
            <li><strong>中间阴线</strong>：阴线实体越小越好，说明空方力量薄弱</li>
            <li><strong>位置要求</strong>：出现在上涨途中为持续信号；出现在低位则为反转信号</li>
            <li><strong>确认条件</strong>：第三根阳线收盘价应高于第一根阳线收盘价</li>
          </ul>
        </div>
      </div>
    </div>

    <h3 id="three-bearish">看跌形态</h3>
    <div class="card-grid">
      <!-- 黄昏之星 -->
      <div id="huang-hun-zhi-xing" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">黄昏之星</h4>
          <span class="card-en">Evening Star</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="huangHunZhiXingOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-red">大阳线</span>
            <span class="tag">十字星/小K线</span>
            <span class="tag tag-green">大阴线</span>
          </div>
        </div>
        <div class="card-body">
          <p>标准三段式：<strong>大阳线 → 十字星/小K线 → 大阴线</strong>。多头动能耗尽 → 分歧加大 → 空头主导，经典<strong>顶部反转形态</strong>，高位出现优先离场。</p>
          <ul>
            <li><strong>中间星线</strong>：理想的黄昏之星中间为十字星，跳空高开更佳，表示多方上攻乏力</li>
            <li><strong>第三根阴线</strong>：阴线实体越大、收盘越低，反转信号越强</li>
            <li><strong>操作建议</strong>：高位出现黄昏之星，应果断减仓或离场，不宜抱侥幸心理</li>
          </ul>
        </div>
      </div>

      <!-- 黑三兵 -->
      <div id="hei-san-bing" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">黑三兵</h4>
          <span class="card-en">Three Black Crows</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="heiSanBingOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-green">连续三根阴线</span>
            <span class="tag">实体依次走低</span>
            <span class="tag">影线短小</span>
          </div>
        </div>
        <div class="card-body">
          <p>连续三根<strong>逐步走低的小阴线</strong>，实体依次下移。空方持续施压，趋势转弱，下跌行情延续。</p>
          <ul>
            <li><strong>理想形态</strong>：每根阴线开盘价在前一日实体中部附近，收盘价接近当日最低</li>
            <li><strong>若第三根阴线突然放大</strong>：恐慌性抛售开始，下跌可能加速</li>
            <li><strong>出现位置</strong>：高位出现为反转信号，下跌途中出现为持续信号</li>
          </ul>
        </div>
      </div>

      <!-- 空方炮 -->
      <div id="kong-fang-pao" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">两阴夹一阳（空方炮）</h4>
          <span class="card-en">Bearish Engulfing Trio</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="kongFangPaoOption" class="card-chart" :height="200" :min-height="200" />
          <div class="chart-tags">
            <span class="tag tag-green">阴线</span>
            <span class="tag tag-red">小阳线</span>
            <span class="tag tag-green">阴线</span>
            <span class="tag">重心下移</span>
          </div>
        </div>
        <div class="card-body">
          <p>阴线 → 阳线 → 阴线，中间阳线实体短小，<strong>整体重心下移</strong>。下跌途中弱势反弹，反弹结束后继续杀跌，下跌趋势延续。</p>
          <ul>
            <li><strong>中间阳线</strong>：阳线实体越小越好，说明多方反击无力</li>
            <li><strong>位置要求</strong>：出现在下跌途中为持续信号；出现在高位则为反转信号</li>
            <li><strong>确认条件</strong>：第三根阴线收盘价应低于第一根阴线收盘价</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- ==================== 多根K线形态 ==================== -->
    <h2 id="multi-kline">多根K线形态</h2>
    <p>多根K线构成的形态周期更长，代表<strong>趋势级别</strong>的信号，是中长期交易的重要参考依据。</p>

    <h3 id="consolidation">整理形态（趋势暂歇，延续原方向）</h3>
    <div class="card-grid">
      <!-- 矩形整理 -->
      <div id="ju-xing" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">矩形整理（箱体）</h4>
          <span class="card-en">Rectangle / Box</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="juXingOption" class="card-chart" :height="280" :min-height="280" />
          <div class="chart-tags">
            <span class="tag">上沿压力</span>
            <span class="tag">下沿支撑</span>
            <span class="tag">区间震荡</span>
          </div>
        </div>
        <div class="card-body">
          <p>股价在<strong>固定的高低区间内反复震荡</strong>，上沿压力、下沿支撑。突破上沿看涨，跌破下沿看跌。</p>
          <ul>
            <li><strong>操作策略</strong>：箱体内高抛低吸，突破上沿加仓做多，跌破下沿止损离场</li>
            <li><strong>突破确认</strong>：放量突破才是有效突破，无量突破大概率是假突破</li>
            <li><strong>箱体宽度</strong>：箱体越宽、震荡时间越长，突破后的行情幅度越大</li>
          </ul>
        </div>
      </div>

      <!-- 上升旗形 -->
      <div id="shang-sheng-qi-xing" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">上升旗形</h4>
          <span class="card-en">Bull Flag</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="shangShengQiXingOption" class="card-chart" :height="280" :min-height="280" />
          <div class="chart-tags">
            <span class="tag tag-red">前期急涨</span>
            <span class="tag">向下倾斜整理通道</span>
            <span class="tag">整理后看涨突破</span>
          </div>
        </div>
        <div class="card-body">
          <p>上涨中途短暂回落，K线呈<strong>向下倾斜的小通道</strong>，整体趋势向上。整理结束后大概率突破上涨。</p>
          <ul>
            <li><strong>形态特征</strong>：旗杆（急涨）→ 旗面（向下倾斜的窄幅整理通道）→ 突破上轨继续上涨</li>
            <li><strong>量能特征</strong>：旗杆段放量，旗面段缩量，突破时再次放量</li>
            <li><strong>操作策略</strong>：突破旗面上轨时入场，止损设在下轨下方</li>
          </ul>
        </div>
      </div>

      <!-- 下降旗形 -->
      <div id="xia-jiang-qi-xing" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">下降旗形</h4>
          <span class="card-en">Bear Flag</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="xiaJiangQiXingOption" class="card-chart" :height="280" :min-height="280" />
          <div class="chart-tags">
            <span class="tag tag-green">前期急跌</span>
            <span class="tag">向上倾斜整理通道</span>
            <span class="tag">整理后看跌突破</span>
          </div>
        </div>
        <div class="card-body">
          <p>下跌中途小幅反弹，K线呈<strong>向上倾斜的小通道</strong>，整体趋势向下。整理结束后继续下跌。</p>
          <ul>
            <li><strong>形态特征</strong>：旗杆（急跌）→ 旗面（向上倾斜的窄幅整理通道）→ 跌破下轨继续下跌</li>
            <li><strong>量能特征</strong>：旗杆段放量，旗面段缩量，跌破时再次放量</li>
            <li><strong>操作策略</strong>：跌破旗面下轨时离场或做空</li>
          </ul>
        </div>
      </div>

      <!-- 上升三角形 -->
      <div id="shang-sheng-san-jiao" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">上升三角形</h4>
          <span class="card-en">Ascending Triangle</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="shangShengSanJiaoOption" class="card-chart" :height="280" :min-height="280" />
          <div class="chart-tags">
            <span class="tag">高点持平（压力线）</span>
            <span class="tag tag-red">低点不断抬高</span>
            <span class="tag">向上突破概率大</span>
          </div>
        </div>
        <div class="card-body">
          <p><strong>高点逐步持平</strong>，<strong>低点不断抬高</strong>。多头占优，向上突破概率大。</p>
          <ul>
            <li><strong>多空博弈</strong>：空方在固定价位防守，但多方支撑位持续上移，最终突破压力线</li>
            <li><strong>突破方向</strong>：大概率向上突破，突破时需放量确认</li>
            <li><strong>目标测算</strong>：突破后最小涨幅 ≈ 三角形最宽处的高度</li>
          </ul>
        </div>
      </div>

      <!-- 下降三角形 -->
      <div id="xia-jiang-san-jiao" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">下降三角形</h4>
          <span class="card-en">Descending Triangle</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="xiaJiangSanJiaoOption" class="card-chart" :height="280" :min-height="280" />
          <div class="chart-tags">
            <span class="tag tag-green">高点不断降低</span>
            <span class="tag">低点持平（支撑线）</span>
            <span class="tag">向下跌破概率大</span>
          </div>
        </div>
        <div class="card-body">
          <p><strong>低点逐步持平</strong>，<strong>高点不断降低</strong>。空头占优，向下跌破概率大。</p>
          <ul>
            <li><strong>多空博弈</strong>：多方在固定价位防守，但空方压力位持续下移，最终跌破支撑线</li>
            <li><strong>突破方向</strong>：大概率向下跌破，跌破时需放量确认</li>
            <li><strong>目标测算</strong>：跌破后最小跌幅 ≈ 三角形最宽处的高度</li>
          </ul>
        </div>
      </div>
    </div>

    <h3 id="reversal">反转形态（趋势彻底扭转）</h3>
    <div class="card-grid">
      <!-- 头肩顶 -->
      <div id="tou-jian-ding" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">头肩顶</h4>
          <span class="card-en">Head and Shoulders Top</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="touJianDingOption" class="card-chart" :height="280" :min-height="280" />
          <div class="chart-tags">
            <span class="tag">左肩</span>
            <span class="tag tag-red">头部（最高）</span>
            <span class="tag">右肩</span>
            <span class="tag tag-green">跌破颈线 = 下跌开启</span>
          </div>
        </div>
        <div class="card-body">
          <p>经典顶部形态：<strong>左肩 → 头部（最高点）→ 右肩</strong>，颈线为关键支撑。跌破颈线，正式开启下跌行情。</p>
          <ul>
            <li><strong>形态要素</strong>：左肩和右肩高度相近，头部显著高于两肩，颈线连接两肩回调低点</li>
            <li><strong>量能配合</strong>：左肩放量 → 头部缩量（背离）→ 右肩再缩量 → 跌破颈线放量</li>
            <li><strong>目标测算</strong>：跌破颈线后最小跌幅 ≈ 头部到颈线的垂直距离</li>
          </ul>
        </div>
      </div>

      <!-- 头肩底 -->
      <div id="tou-jian-di" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">头肩底</h4>
          <span class="card-en">Head and Shoulders Bottom</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="touJianDiOption" class="card-chart" :height="280" :min-height="280" />
          <div class="chart-tags">
            <span class="tag">左肩</span>
            <span class="tag tag-green">头部（最低）</span>
            <span class="tag">右肩</span>
            <span class="tag tag-red">突破颈线 = 上涨开启</span>
          </div>
        </div>
        <div class="card-body">
          <p>经典底部形态：<strong>左肩 → 头部（最低点）→ 右肩</strong>，颈线为关键压力。突破颈线，正式开启上涨行情。</p>
          <ul>
            <li><strong>形态要素</strong>：左肩和右肩低点相近，头部显著低于两肩，颈线连接两肩反弹高点</li>
            <li><strong>量能配合</strong>：左肩放量 → 头部缩量 → 右肩温和放量 → 突破颈线明显放量</li>
            <li><strong>目标测算</strong>：突破颈线后最小涨幅 ≈ 头部到颈线的垂直距离</li>
          </ul>
        </div>
      </div>

      <!-- 双重顶 -->
      <div id="shuang-chong-ding" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">双重顶（M顶）</h4>
          <span class="card-en">Double Top</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="shuangChongDingOption" class="card-chart" :height="280" :min-height="280" />
          <div class="chart-tags">
            <span class="tag">两次冲高至相近高点</span>
            <span class="tag tag-green">二次冲高无力</span>
            <span class="tag">跌破颈线 = 见顶</span>
          </div>
        </div>
        <div class="card-body">
          <p>两次冲高至相近高点，形成<strong>"M"形状</strong>，二次冲高无力，见顶信号。</p>
          <ul>
            <li><strong>形态特征</strong>：两个峰顶高度相近，中间回调低点形成颈线，跌破颈线确认反转</li>
            <li><strong>量能特征</strong>：第一个顶放量，第二个顶缩量（量价背离），是重要的确认信号</li>
            <li><strong>目标测算</strong>：跌破颈线后最小跌幅 ≈ 峰顶到颈线的垂直距离</li>
          </ul>
        </div>
      </div>

      <!-- 双重底 -->
      <div id="shuang-chong-di" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">双重底（W底）</h4>
          <span class="card-en">Double Bottom</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="shuangChongDiOption" class="card-chart" :height="280" :min-height="280" />
          <div class="chart-tags">
            <span class="tag">两次下探至相近低点</span>
            <span class="tag tag-red">二次下跌不破前低</span>
            <span class="tag">突破颈线 = 见底</span>
          </div>
        </div>
        <div class="card-body">
          <p>两次下探至相近低点，形成<strong>"W"形状</strong>，二次下跌不破前低，见底信号。</p>
          <ul>
            <li><strong>形态特征</strong>：两个谷底低点相近，中间反弹高点形成颈线，突破颈线确认反转</li>
            <li><strong>量能特征</strong>：第一个底放量，第二个底缩量，突破颈线时明显放量确认</li>
            <li><strong>目标测算</strong>：突破颈线后最小涨幅 ≈ 谷底到颈线的垂直距离</li>
          </ul>
        </div>
      </div>

      <!-- 三重顶/三重底 -->
      <div id="san-chong-ding-di" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">三重顶 / 三重底</h4>
          <span class="card-en">Triple Top / Triple Bottom</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="sanChongDingOption" class="card-chart" :height="280" :min-height="280" />
          <div class="chart-tags">
            <span class="tag">三次触碰同一价位</span>
            <span class="tag">形态比双重更稳固</span>
            <span class="tag">反转信号可靠性更强</span>
          </div>
        </div>
        <div class="card-body">
          <p>三次触碰同一价位区间，形态比双重顶/底<strong>更稳固</strong>，反转信号可靠性更强。三重顶为顶部反转，三重底为底部反转。</p>
          <ul>
            <li><strong>形态特征</strong>：三个峰顶（或谷底）高度相近，间隔时间越均匀越可靠</li>
            <li><strong>与头肩顶区别</strong>：三重顶三峰高度相近，头肩顶中间峰显著更高</li>
            <li><strong>量能递减</strong>：三重顶的三个峰成交量依次递减，是重要的确认信号</li>
          </ul>
          <p class="card-note">上图为三重顶示例，三重底为镜像形态（三次探底不破 → 突破颈线上涨）。</p>
        </div>
      </div>

      <!-- 圆弧顶/圆弧底 -->
      <div id="yuan-hu-ding-di" class="kline-card">
        <div class="card-header">
          <h4 class="card-title">圆弧顶 / 圆弧底</h4>
          <span class="card-en">Rounded Top / Bottom</span>
        </div>
        <div class="card-chart-wrap">
          <ECharts :option="yuanHuDiOption" class="card-chart" :height="280" :min-height="280" />
          <div class="chart-tags">
            <span class="tag">缓慢形成弧形轮廓</span>
            <span class="tag">涨跌节奏平缓</span>
            <span class="tag">周期较长</span>
          </div>
        </div>
        <div class="card-body">
          <p>K线缓慢形成弧形轮廓，涨跌节奏平缓。<strong>圆弧底</strong>是缓慢筑底，后续涨幅空间较大；<strong>圆弧顶</strong>是缓慢筑顶，后续下跌周期偏长。</p>
          <ul>
            <li><strong>形态特征</strong>：没有明显的转折点，K线沿弧形缓慢运行，成交量也呈弧形分布</li>
            <li><strong>圆弧底</strong>：左侧缩量下跌 → 底部持续缩量 → 右侧温和放量上涨 → 突破颈线加速</li>
            <li><strong>时间周期</strong>：圆弧形态通常需要较长时间构筑，周期越长后续行情越大</li>
          </ul>
          <p class="card-note">上图为圆弧底示例，圆弧顶为镜像形态（缓慢筑顶后下跌）。</p>
        </div>
      </div>
    </div>

    <!-- ==================== 补充实用要点 ==================== -->
    <h2 id="practical-tips">补充实用要点</h2>
    <div class="tips-section">
      <div class="tip-item">
        <h4>位置优先</h4>
        <p>同一形态，出现在<strong>高位、低位、中途</strong>，含义完全不同。低位看涨形态可靠性远高于中途，高位看跌形态优先警惕。</p>
      </div>
      <div class="tip-item">
        <h4>配合量能</h4>
        <p>反转形态突破时，<strong>放量</strong>才能确认有效；无量突破大概率是假突破。量在价先，成交量是K线形态最关键的验证指标。</p>
      </div>
      <div class="tip-item">
        <h4>周期区分</h4>
        <p>日线形态信号强于分时线，<strong>周线/月线</strong>形态代表大级别趋势，参考价值最高。大周期定方向，小周期找买卖点。</p>
      </div>
      <div class="tip-item">
        <h4>规避单一判断</h4>
        <p>K线形态需搭配<strong>均线、MACD、成交量</strong>等指标组合使用，降低误判概率。单一形态的准确率有限，多指标共振才是高胜率信号。</p>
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
  { id: 'combo-patterns', title: 'K线组合形态', level: 1 },
  { id: 'two-kline', title: '两根K线组合', level: 2 },
  { id: 'shu-guang-chu-xian', title: '曙光初现', level: 3 },
  { id: 'hao-you-fan-gong', title: '好友反攻', level: 3 },
  { id: 'shen-huai-liu-jia', title: '身怀六甲（孕线）', level: 3 },
  { id: 'yang-bao-yin', title: '穿头破脚（阳包阴）', level: 3 },
  { id: 'ping-di-xing-tai', title: '平底形态', level: 3 },
  { id: 'xu-ri-dong-sheng', title: '旭日东升', level: 3 },
  { id: 'wu-yun-gai-ding', title: '乌云盖顶', level: 3 },
  { id: 'dan-you-fan-gong', title: '淡友反攻', level: 3 },
  { id: 'yin-bao-yang', title: '阴包阳', level: 3 },
  { id: 'gao-wei-yun-xian', title: '高位孕线', level: 3 },
  { id: 'three-kline', title: '三根K线经典组合', level: 2 },
  { id: 'zao-chen-zhi-xing', title: '早晨之星', level: 3 },
  { id: 'hong-san-bing', title: '红三兵', level: 3 },
  { id: 'duo-fang-pao', title: '两阳夹一阴（多方炮）', level: 3 },
  { id: 'huang-hun-zhi-xing', title: '黄昏之星', level: 3 },
  { id: 'hei-san-bing', title: '黑三兵', level: 3 },
  { id: 'kong-fang-pao', title: '两阴夹一阳（空方炮）', level: 3 },
  { id: 'multi-kline', title: '多根K线形态', level: 2 },
  { id: 'ju-xing', title: '矩形整理（箱体）', level: 3 },
  { id: 'shang-sheng-qi-xing', title: '上升旗形', level: 3 },
  { id: 'xia-jiang-qi-xing', title: '下降旗形', level: 3 },
  { id: 'shang-sheng-san-jiao', title: '上升三角形', level: 3 },
  { id: 'xia-jiang-san-jiao', title: '下降三角形', level: 3 },
  { id: 'tou-jian-ding', title: '头肩顶', level: 3 },
  { id: 'tou-jian-di', title: '头肩底', level: 3 },
  { id: 'shuang-chong-ding', title: '双重顶（M顶）', level: 3 },
  { id: 'shuang-chong-di', title: '双重底（W底）', level: 3 },
  { id: 'san-chong-ding-di', title: '三重顶 / 三重底', level: 3 },
  { id: 'yuan-hu-ding-di', title: '圆弧顶 / 圆弧底', level: 3 },
  { id: 'practical-tips', title: '补充实用要点', level: 2 },
]

// ---- 图表配置工厂函数 ----
function makeOption(
  dates: string[],
  ohlc: number[][],
  labelMap: Record<number, string>,
  overrides?: { yMin?: number; yMax?: number; barWidth?: string; markLines?: any[]; grid?: Record<string, string> },
) {
  return computed(() => {
    const bg = isDark.value ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)'
    const textColor = isDark.value ? '#e2e8f0' : '#1e293b'
    const axisLabelColor = isDark.value ? '#64748b' : '#94a3b8'
    const splitColor = isDark.value ? '#1e293b' : '#e2e8f0'
    const axisLineColor = isDark.value ? '#334155' : '#cbd5e1'
    const labelColor = isDark.value ? '#f5b82e' : '#b45309'

    const grid = overrides?.grid || { left: '12%', right: '5%', top: '12%', bottom: '20%' }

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
          const label = labelMap[item.dataIndex] || ''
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
      grid,
      xAxis: {
        type: 'category',
        data: dates,
        axisLine: { lineStyle: { color: axisLineColor } },
        axisTick: { show: false },
        axisLabel: { color: axisLabelColor, fontSize: 11 },
      },
      yAxis: {
        min: overrides?.yMin,
        max: overrides?.yMax,
        scale: !overrides?.yMin,
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { lineStyle: { color: splitColor } },
        axisLabel: { color: axisLabelColor, fontSize: 10 },
      },
      series: [{
        type: 'candlestick',
        data: ohlc,
        itemStyle: {
          color: '#ef4444',
          color0: '#22c55e',
          borderColor: '#ef4444',
          borderColor0: '#22c55e',
        },
        barWidth: overrides?.barWidth || '35%',
        markLine: overrides?.markLines ? {
          silent: true,
          symbol: 'none',
          lineStyle: { type: 'dashed', color: isDark.value ? '#f5b82e' : '#b45309', width: 1 },
          data: overrides.markLines,
        } : undefined,
      }],
    }
  })
}

// ==================== 两根K线 - 看涨组合 ====================

// -- 曙光初现 --
const shuGuangChuXianDates = ['06-02', '06-03']
const shuGuangChuXianOHLC = [[106, 96, 108, 94], [95, 102, 103, 93]]
const shuGuangChuXianLabels: Record<number, string> = { 0: '大阴线', 1: '曙光初现(阳线)' }
const shuGuangChuXianOption = makeOption(shuGuangChuXianDates, shuGuangChuXianOHLC, shuGuangChuXianLabels)

// -- 好友反攻 --
const haoYouFanGongDates = ['06-02', '06-03']
const haoYouFanGongOHLC = [[106, 96, 108, 94], [95, 96.5, 98, 93]]
const haoYouFanGongLabels: Record<number, string> = { 0: '大阴线', 1: '好友反攻(收盘接近前日)' }
const haoYouFanGongOption = makeOption(haoYouFanGongDates, haoYouFanGongOHLC, haoYouFanGongLabels)

// -- 身怀六甲（孕线）--
const shenHuaiLiuJiaDates = ['06-02', '06-03']
const shenHuaiLiuJiaOHLC = [[100, 108, 110, 98], [104, 106, 107, 103]]
const shenHuaiLiuJiaLabels: Record<number, string> = { 0: '长阳线', 1: '小K线(孕线)' }
const shenHuaiLiuJiaOption = makeOption(shenHuaiLiuJiaDates, shenHuaiLiuJiaOHLC, shenHuaiLiuJiaLabels)

// -- 穿头破脚（阳包阴）--
const yangBaoYinDates = ['06-02', '06-03']
const yangBaoYinOHLC = [[104, 98, 105, 97], [96, 106, 108, 95]]
const yangBaoYinLabels: Record<number, string> = { 0: '阴线', 1: '阳包阴(完全吞没)' }
const yangBaoYinOption = makeOption(yangBaoYinDates, yangBaoYinOHLC, yangBaoYinLabels)

// -- 平底形态 --
const pingDiXingTaiDates = ['06-02', '06-03']
const pingDiXingTaiOHLC = [[106, 96, 107, 94], [95, 103, 104, 94]]
const pingDiXingTaiLabels: Record<number, string> = { 0: '阴线', 1: '平底(最低价持平)' }
const pingDiXingTaiOption = makeOption(pingDiXingTaiDates, pingDiXingTaiOHLC, pingDiXingTaiLabels)

// -- 旭日东升 --
const xuRiDongShengDates = ['06-02', '06-03']
const xuRiDongShengOHLC = [[106, 94, 106, 94], [100, 108, 108, 100]]
const xuRiDongShengLabels: Record<number, string> = { 0: '大阴线', 1: '旭日东升(收盘超越前开)' }
const xuRiDongShengOption = makeOption(xuRiDongShengDates, xuRiDongShengOHLC, xuRiDongShengLabels)

// ==================== 两根K线 - 看跌组合 ====================

// -- 乌云盖顶 --
const wuYunGaiDingDates = ['06-02', '06-03']
const wuYunGaiDingOHLC = [[96, 106, 108, 94], [107, 100, 109, 99]]
const wuYunGaiDingLabels: Record<number, string> = { 0: '大阳线', 1: '乌云盖顶(阴线)' }
const wuYunGaiDingOption = makeOption(wuYunGaiDingDates, wuYunGaiDingOHLC, wuYunGaiDingLabels)

// -- 淡友反攻 --
const danYouFanGongDates = ['06-02', '06-03']
const danYouFanGongOHLC = [[96, 106, 108, 94], [107, 105.5, 109, 104]]
const danYouFanGongLabels: Record<number, string> = { 0: '大阳线', 1: '淡友反攻(收盘接近前日)' }
const danYouFanGongOption = makeOption(danYouFanGongDates, danYouFanGongOHLC, danYouFanGongLabels)

// -- 阴包阳 --
const yinBaoYangDates = ['06-02', '06-03']
const yinBaoYangOHLC = [[98, 104, 105, 97], [106, 96, 107, 94]]
const yinBaoYangLabels: Record<number, string> = { 0: '阳线', 1: '阴包阳(完全吞没)' }
const yinBaoYangOption = makeOption(yinBaoYangDates, yinBaoYangOHLC, yinBaoYangLabels)

// -- 高位孕线 --
const gaoWeiYunXianDates = ['06-02', '06-03']
const gaoWeiYunXianOHLC = [[100, 110, 112, 98], [106, 108, 109, 105]]
const gaoWeiYunXianLabels: Record<number, string> = { 0: '长阳线(高位)', 1: '小K线(孕线)' }
const gaoWeiYunXianOption = makeOption(gaoWeiYunXianDates, gaoWeiYunXianOHLC, gaoWeiYunXianLabels)

// ==================== 三根K线 - 看涨形态 ====================

// -- 早晨之星 --
const zaoChenZhiXingDates = ['06-02', '06-03', '06-04']
const zaoChenZhiXingOHLC = [[106, 98, 108, 96], [97, 97.5, 99, 94], [98, 105, 107, 97]]
const zaoChenZhiXingLabels: Record<number, string> = { 0: '大阴线', 1: '十字星', 2: '大阳线(启明星)' }
const zaoChenZhiXingOption = makeOption(zaoChenZhiXingDates, zaoChenZhiXingOHLC, zaoChenZhiXingLabels, { barWidth: '25%' })

// -- 红三兵 --
const hongSanBingDates = ['06-02', '06-03', '06-04']
const hongSanBingOHLC = [[100, 103, 104, 99], [103, 106, 107, 102], [106, 110, 111, 105]]
const hongSanBingLabels: Record<number, string> = { 0: '阳线①', 1: '阳线②', 2: '阳线③' }
const hongSanBingOption = makeOption(hongSanBingDates, hongSanBingOHLC, hongSanBingLabels, { barWidth: '25%' })

// -- 多方炮 --
const duoFangPaoDates = ['06-02', '06-03', '06-04']
const duoFangPaoOHLC = [[100, 104, 105, 99], [104, 102, 105, 101], [102, 107, 108, 101]]
const duoFangPaoLabels: Record<number, string> = { 0: '阳线', 1: '小阴线(洗盘)', 2: '阳线(多方炮)' }
const duoFangPaoOption = makeOption(duoFangPaoDates, duoFangPaoOHLC, duoFangPaoLabels, { barWidth: '25%' })

// ==================== 三根K线 - 看跌形态 ====================

// -- 黄昏之星 --
const huangHunZhiXingDates = ['06-02', '06-03', '06-04']
const huangHunZhiXingOHLC = [[98, 106, 108, 96], [106, 105.5, 108, 103], [105, 97, 106, 95]]
const huangHunZhiXingLabels: Record<number, string> = { 0: '大阳线', 1: '十字星', 2: '大阴线(黄昏之星)' }
const huangHunZhiXingOption = makeOption(huangHunZhiXingDates, huangHunZhiXingOHLC, huangHunZhiXingLabels, { barWidth: '25%' })

// -- 黑三兵 --
const heiSanBingDates = ['06-02', '06-03', '06-04']
const heiSanBingOHLC = [[106, 103, 107, 102], [103, 100, 104, 99], [100, 96, 101, 95]]
const heiSanBingLabels: Record<number, string> = { 0: '阴线①', 1: '阴线②', 2: '阴线③' }
const heiSanBingOption = makeOption(heiSanBingDates, heiSanBingOHLC, heiSanBingLabels, { barWidth: '25%' })

// -- 空方炮 --
const kongFangPaoDates = ['06-02', '06-03', '06-04']
const kongFangPaoOHLC = [[106, 100, 107, 99], [100, 102, 103, 99], [102, 96, 103, 95]]
const kongFangPaoLabels: Record<number, string> = { 0: '阴线', 1: '小阳线(反弹)', 2: '阴线(空方炮)' }
const kongFangPaoOption = makeOption(kongFangPaoDates, kongFangPaoOHLC, kongFangPaoLabels, { barWidth: '25%' })

// ==================== 多根K线 - 整理形态 ====================

// -- 矩形整理 --
const juXingDates: string[] = []
const juXingOHLC: number[][] = []
const juXingLabels: Record<number, string> = {}
let juXingPrice = 100
for (let i = 0; i < 20; i++) {
  juXingDates.push(`D${i + 1}`)
  const phase = (i % 5) / 5
  const trend = Math.sin(phase * Math.PI * 2) * 3
  const open = juXingPrice
  const close = open + trend * (Math.random() > 0.5 ? 1 : -1)
  const high = Math.max(open, close) + Math.random() * 1.5
  const low = Math.min(open, close) - Math.random() * 1.5
  const clampedHigh = Math.min(high, 108)
  const clampedLow = Math.max(low, 92)
  juXingOHLC.push([+open.toFixed(1), +(Math.max(93, Math.min(107, close))).toFixed(1), +clampedHigh.toFixed(1), +clampedLow.toFixed(1)])
  juXingPrice = +(Math.max(93, Math.min(107, close))).toFixed(1)
}
const juXingOption = makeOption(juXingDates, juXingOHLC, juXingLabels, {
  yMin: 88, yMax: 112, barWidth: '50%',
  markLines: [
    { yAxis: 106, label: { formatter: '压力线', position: 'end', color: '#ef4444', fontSize: 11 } },
    { yAxis: 94, label: { formatter: '支撑线', position: 'end', color: '#22c55e', fontSize: 11 } },
  ],
  grid: { left: '8%', right: '8%', top: '8%', bottom: '10%' },
})

// -- 上升旗形 --
const shangShengQiXingDates: string[] = []
const shangShengQiXingOHLC: number[][] = []
const shangShengQiXingLabels: Record<number, string> = {}
let sqPrice = 90
// 旗杆：急涨
for (let i = 0; i < 8; i++) {
  shangShengQiXingDates.push(`D${i + 1}`)
  const open = sqPrice
  const close = open + 1.5 + Math.random() * 1.5
  sqPrice = close
  shangShengQiXingOHLC.push([+open.toFixed(1), +close.toFixed(1), +(close + Math.random()).toFixed(1), +(open - Math.random()).toFixed(1)])
}
// 旗面：向下倾斜窄幅整理
let flagHigh = sqPrice + 1
let flagLow = sqPrice - 4
for (let i = 8; i < 18; i++) {
  shangShengQiXingDates.push(`D${i + 1}`)
  flagHigh -= 0.25
  flagLow -= 0.25
  const open = flagHigh - Math.random() * 1
  const close = open - 0.5 - Math.random() * 1
  shangShengQiXingOHLC.push([+open.toFixed(1), +close.toFixed(1), +(open + 0.8).toFixed(1), +(close - 0.8).toFixed(1)])
}
// 突破
shangShengQiXingDates.push('D19', 'D20')
shangShengQiXingOHLC.push([+flagHigh.toFixed(1), +(flagHigh + 2.5).toFixed(1), +(flagHigh + 3).toFixed(1), +(flagHigh - 0.5).toFixed(1)])
shangShengQiXingOHLC.push([+(flagHigh + 2.5).toFixed(1), +(flagHigh + 4.5).toFixed(1), +(flagHigh + 5).toFixed(1), +(flagHigh + 2).toFixed(1)])

const shangShengQiXingOption = makeOption(shangShengQiXingDates, shangShengQiXingOHLC, shangShengQiXingLabels, {
  yMin: 86, yMax: 112, barWidth: '55%',
  grid: { left: '8%', right: '3%', top: '8%', bottom: '10%' },
})

// -- 下降旗形 --
const xiaJiangQiXingDates: string[] = []
const xiaJiangQiXingOHLC: number[][] = []
const xiaJiangQiXingLabels: Record<number, string> = {}
let xqPrice = 108
// 旗杆：急跌
for (let i = 0; i < 8; i++) {
  xiaJiangQiXingDates.push(`D${i + 1}`)
  const open = xqPrice
  const close = open - 1.5 - Math.random() * 1.5
  xqPrice = close
  xiaJiangQiXingOHLC.push([+open.toFixed(1), +close.toFixed(1), +(open + Math.random()).toFixed(1), +(close - Math.random()).toFixed(1)])
}
// 旗面：向上倾斜窄幅整理
let xflagHigh = xqPrice + 4
let xflagLow = xqPrice
for (let i = 8; i < 18; i++) {
  xiaJiangQiXingDates.push(`D${i + 1}`)
  xflagHigh += 0.2
  xflagLow += 0.2
  const open = xflagLow + Math.random() * 1
  const close = open + 0.5 + Math.random() * 0.8
  xiaJiangQiXingOHLC.push([+open.toFixed(1), +close.toFixed(1), +(close + 0.6).toFixed(1), +(open - 0.6).toFixed(1)])
}
// 跌破
xiaJiangQiXingDates.push('D19', 'D20')
xiaJiangQiXingOHLC.push([+xflagLow.toFixed(1), +(xflagLow - 2).toFixed(1), +(xflagLow + 0.5).toFixed(1), +(xflagLow - 2.5).toFixed(1)])
xiaJiangQiXingOHLC.push([+(xflagLow - 2).toFixed(1), +(xflagLow - 4).toFixed(1), +(xflagLow - 1.5).toFixed(1), +(xflagLow - 4.5).toFixed(1)])

const xiaJiangQiXingOption = makeOption(xiaJiangQiXingDates, xiaJiangQiXingOHLC, xiaJiangQiXingLabels, {
  yMin: 88, yMax: 114, barWidth: '55%',
  grid: { left: '8%', right: '3%', top: '8%', bottom: '10%' },
})

// -- 上升三角形 --
const shangShengSanJiaoDates: string[] = []
const shangShengSanJiaoOHLC: number[][] = []
const shangShengSanJiaoLabels: Record<number, string> = {}
let ssjPrice = 94
for (let i = 0; i < 20; i++) {
  shangShengSanJiaoDates.push(`D${i + 1}`)
  const risingLow = 90 + (i / 19) * 10
  const open = risingLow + Math.random() * 3
  const close = open + (Math.random() - 0.3) * 3
  const high = Math.min(close + Math.random() * 2, 106)
  const low = Math.max(open - Math.random() * 2, risingLow - 1)
  shangShengSanJiaoOHLC.push([+open.toFixed(1), +close.toFixed(1), +high.toFixed(1), +low.toFixed(1)])
  ssjPrice = close
}
const shangShengSanJiaoOption = makeOption(shangShengSanJiaoDates, shangShengSanJiaoOHLC, shangShengSanJiaoLabels, {
  yMin: 85, yMax: 112, barWidth: '50%',
  markLines: [
    { yAxis: 105, label: { formatter: '压力线', position: 'end', color: '#ef4444', fontSize: 11 } },
  ],
  grid: { left: '8%', right: '8%', top: '8%', bottom: '10%' },
})

// -- 下降三角形 --
const xiaJiangSanJiaoDates: string[] = []
const xiaJiangSanJiaoOHLC: number[][] = []
const xiaJiangSanJiaoLabels: Record<number, string> = {}
for (let i = 0; i < 20; i++) {
  xiaJiangSanJiaoDates.push(`D${i + 1}`)
  const fallingHigh = 108 - (i / 19) * 10
  const open = fallingHigh - Math.random() * 3
  const close = open - (Math.random() - 0.3) * 3
  const high = Math.min(open + Math.random() * 2, fallingHigh + 1)
  const low = Math.max(close - Math.random() * 2, 93)
  xiaJiangSanJiaoOHLC.push([+open.toFixed(1), +close.toFixed(1), +high.toFixed(1), +low.toFixed(1)])
}
const xiaJiangSanJiaoOption = makeOption(xiaJiangSanJiaoDates, xiaJiangSanJiaoOHLC, xiaJiangSanJiaoLabels, {
  yMin: 88, yMax: 114, barWidth: '50%',
  markLines: [
    { yAxis: 94, label: { formatter: '支撑线', position: 'end', color: '#22c55e', fontSize: 11 } },
  ],
  grid: { left: '8%', right: '8%', top: '8%', bottom: '10%' },
})

// ==================== 多根K线 - 反转形态 ====================

// -- 头肩顶 --
const touJianDingDates: string[] = []
const touJianDingOHLC: number[][] = []
const touJianDingLabels: Record<number, string> = {}
// 颈线 ~100，左肩 ~104，头 ~110，右肩 ~104
const tjdPlan = [
  [98, 101], [100, 103], [102, 104], [103, 104], [103, 101],  // 涨至左肩
  [102, 100], [101, 99], [100, 98], [99, 100],                 // 回调
  [99, 103], [101, 106], [103, 109], [106, 110], [108, 110],   // 涨至头
  [109, 105], [105, 102], [103, 101], [102, 100],              // 回调至颈线
  [100, 102], [102, 104], [103, 104], [104, 103],               // 涨至右肩
  [103, 101], [101, 98], [99, 96],                              // 跌破颈线
]
let tjdPrev = 100
for (const [o, c] of tjdPlan) {
  touJianDingDates.push(`D${touJianDingDates.length + 1}`)
  const high = Math.max(o, c) + Math.random() * 1
  const low = Math.min(o, c) - Math.random() * 1
  touJianDingOHLC.push([+o.toFixed(1), +c.toFixed(1), +high.toFixed(1), +low.toFixed(1)])
  tjdPrev = c
}
touJianDingLabels[5] = '左肩'
touJianDingLabels[13] = '头部'
touJianDingLabels[21] = '右肩'

const touJianDingOption = makeOption(touJianDingDates, touJianDingOHLC, touJianDingLabels, {
  yMin: 92, yMax: 116, barWidth: '65%',
  markLines: [
    { yAxis: 100, label: { formatter: '颈线', position: 'end', color: '#f5b82e', fontSize: 11 } },
  ],
  grid: { left: '8%', right: '8%', top: '8%', bottom: '10%' },
})

// -- 头肩底 --
const touJianDiDates: string[] = []
const touJianDiOHLC: number[][] = []
const touJianDiLabels: Record<number, string> = {}
// 颈线 ~106，左肩 ~100，头 ~94，右肩 ~100
const tjdPlan2 = [
  [106, 103], [104, 101], [103, 100], [101, 100], [102, 104],   // 跌至左肩
  [103, 106], [105, 107], [106, 108], [107, 106],                // 反弹
  [106, 102], [103, 98], [100, 95], [97, 94], [95, 94],         // 跌至头
  [95, 100], [99, 104], [102, 106], [105, 106],                  // 反弹至颈线
  [105, 103], [103, 101], [101, 100], [100, 101],                // 跌至右肩
  [102, 105], [105, 108], [107, 110],                             // 突破颈线
]
for (const [o, c] of tjdPlan2) {
  touJianDiDates.push(`D${touJianDiDates.length + 1}`)
  const high = Math.max(o, c) + Math.random() * 1
  const low = Math.min(o, c) - Math.random() * 1
  touJianDiOHLC.push([+o.toFixed(1), +c.toFixed(1), +high.toFixed(1), +low.toFixed(1)])
}
touJianDiLabels[4] = '左肩'
touJianDiLabels[12] = '头部'
touJianDiLabels[20] = '右肩'

const touJianDiOption = makeOption(touJianDiDates, touJianDiOHLC, touJianDiLabels, {
  yMin: 88, yMax: 116, barWidth: '65%',
  markLines: [
    { yAxis: 106, label: { formatter: '颈线', position: 'end', color: '#f5b82e', fontSize: 11 } },
  ],
  grid: { left: '8%', right: '8%', top: '8%', bottom: '10%' },
})

// -- 双重顶（M顶）--
const shuangChongDingDates: string[] = []
const shuangChongDingOHLC: number[][] = []
const shuangChongDingLabels: Record<number, string> = {}
// 颈线 ~100，双顶 ~108
const scdPlan = [
  [100, 103], [102, 105], [104, 107], [106, 108], [107, 106],
  [105, 103], [103, 101], [101, 100], [100, 102], [102, 105],
  [104, 107], [106, 108], [107, 107], [106, 104], [104, 102],
  [102, 100], [100, 98], [98, 96],
]
for (const [o, c] of scdPlan) {
  shuangChongDingDates.push(`D${shuangChongDingDates.length + 1}`)
  const high = Math.max(o, c) + Math.random() * 1
  const low = Math.min(o, c) - Math.random() * 1
  shuangChongDingOHLC.push([+o.toFixed(1), +c.toFixed(1), +high.toFixed(1), +low.toFixed(1)])
}
shuangChongDingLabels[3] = 'M顶①'
shuangChongDingLabels[11] = 'M顶②'

const shuangChongDingOption = makeOption(shuangChongDingDates, shuangChongDingOHLC, shuangChongDingLabels, {
  yMin: 92, yMax: 114, barWidth: '60%',
  markLines: [
    { yAxis: 100, label: { formatter: '颈线', position: 'end', color: '#f5b82e', fontSize: 11 } },
  ],
  grid: { left: '8%', right: '8%', top: '8%', bottom: '10%' },
})

// -- 双重底（W底）--
const shuangChongDiDates: string[] = []
const shuangChongDiOHLC: number[][] = []
const shuangChongDiLabels: Record<number, string> = {}
// 颈线 ~106，双底 ~96
const scdPlan2 = [
  [106, 103], [103, 100], [100, 97], [97, 96], [96, 98],
  [98, 101], [101, 104], [103, 106], [105, 107], [106, 105],
  [105, 102], [102, 99], [99, 97], [97, 96], [96, 99],
  [99, 102], [102, 105], [105, 108], [107, 110],
]
for (const [o, c] of scdPlan2) {
  shuangChongDiDates.push(`D${shuangChongDiDates.length + 1}`)
  const high = Math.max(o, c) + Math.random() * 1
  const low = Math.min(o, c) - Math.random() * 1
  shuangChongDiOHLC.push([+o.toFixed(1), +c.toFixed(1), +high.toFixed(1), +low.toFixed(1)])
}
shuangChongDiLabels[3] = 'W底①'
shuangChongDiLabels[13] = 'W底②'

const shuangChongDiOption = makeOption(shuangChongDiDates, shuangChongDiOHLC, shuangChongDiLabels, {
  yMin: 90, yMax: 116, barWidth: '60%',
  markLines: [
    { yAxis: 106, label: { formatter: '颈线', position: 'end', color: '#f5b82e', fontSize: 11 } },
  ],
  grid: { left: '8%', right: '8%', top: '8%', bottom: '10%' },
})

// -- 三重顶 --
const sanChongDingDates: string[] = []
const sanChongDingOHLC: number[][] = []
const sanChongDingLabels: Record<number, string> = {}
const scdPlan3 = [
  [100, 103], [102, 105], [104, 107], [106, 108], [107, 106], [106, 104],
  [103, 101], [101, 100], [100, 102], [102, 105], [104, 107], [106, 108],
  [107, 106], [105, 103], [103, 101], [101, 100], [100, 102], [103, 106],
  [105, 108], [107, 107], [106, 105], [104, 102], [102, 100], [99, 97], [98, 95],
]
for (const [o, c] of scdPlan3) {
  sanChongDingDates.push(`D${sanChongDingDates.length + 1}`)
  const high = Math.max(o, c) + Math.random() * 1
  const low = Math.min(o, c) - Math.random() * 1
  sanChongDingOHLC.push([+o.toFixed(1), +c.toFixed(1), +high.toFixed(1), +low.toFixed(1)])
}
sanChongDingLabels[3] = '顶①'
sanChongDingLabels[11] = '顶②'
sanChongDingLabels[19] = '顶③'

const sanChongDingOption = makeOption(sanChongDingDates, sanChongDingOHLC, sanChongDingLabels, {
  yMin: 90, yMax: 114, barWidth: '65%',
  markLines: [
    { yAxis: 100, label: { formatter: '颈线', position: 'end', color: '#f5b82e', fontSize: 11 } },
  ],
  grid: { left: '8%', right: '8%', top: '8%', bottom: '10%' },
})

// -- 圆弧底 --
const yuanHuDiDates: string[] = []
const yuanHuDiOHLC: number[][] = []
const yuanHuDiLabels: Record<number, string> = {}
// 从100缓慢下跌到92再缓慢上涨到102，形成弧形
for (let i = 0; i < 22; i++) {
  yuanHuDiDates.push(`D${i + 1}`)
  const t = i / 21 // 0 到 1
  const arc = -Math.cos(t * Math.PI) * 5
  const center = 97 + t * 5
  const price = center + arc
  const open = price + (Math.random() - 0.5) * 1.5
  const close = price + (Math.random() - 0.5) * 1.5
  yuanHuDiOHLC.push([+open.toFixed(1), +close.toFixed(1), +(Math.max(open, close) + 0.8).toFixed(1), +(Math.min(open, close) - 0.8).toFixed(1)])
}

const yuanHuDiOption = makeOption(yuanHuDiDates, yuanHuDiOHLC, yuanHuDiLabels, {
  yMin: 86, yMax: 112, barWidth: '55%',
  grid: { left: '8%', right: '3%', top: '8%', bottom: '10%' },
})
</script>

<style scoped>
.page-intro {
  font-size: 1.05rem;
  line-height: 1.8;
  color: var(--vp-c-text-2);
  margin-bottom: 1.5rem;
}

h2 {
  font-size: 1.5rem;
  font-weight: 700;
  margin-top: 2.5rem;
  margin-bottom: 0.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--vp-c-border);
}

h3 {
  font-size: 1.2rem;
  font-weight: 600;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
  color: var(--vp-c-brand-1);
}

.card-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1rem;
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
  font-size: 1.1rem;
  font-weight: 700;
  margin: 0;
  color: var(--vp-c-text-1);
}
.card-en {
  font-size: 0.78rem;
  color: var(--vp-c-text-3);
}

.card-chart-wrap { padding: 0.25rem 0.75rem 0; }

.chart-tags {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.25rem;
}
.tag {
  font-size: 0.7rem;
  padding: 0.1rem 0.45rem;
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
  font-size: 0.88rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
.card-body p { margin: 0 0 0.5rem; }
.card-body ul {
  padding-left: 1.1rem;
  margin: 0;
  list-style: none;
}
.card-body li {
  position: relative;
  margin-bottom: 0.3rem;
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
.card-note {
  font-size: 0.82rem;
  color: var(--vp-c-text-3);
  font-style: italic;
  margin-top: 0.5rem;
}

/* 实用要点区域 */
.tips-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin-top: 1rem;
}
@media (max-width: 640px) {
  .tips-section { grid-template-columns: 1fr; }
}
.tip-item {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
}
.tip-item h4 {
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
  color: var(--vp-c-brand-1);
}
.tip-item p {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
</style>
