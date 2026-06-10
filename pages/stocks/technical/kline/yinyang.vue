<template>
  <div class="yinyang-page">
    <h1>阳线与阴线</h1>
    <p class="page-intro">阳线与阴线是K线最基本的两种形态，反映了买卖双方力量的强弱对比。</p>

    <div class="kline-image-wrap">
      <img :src="klineImg" alt="K线图 - 阳线与阴线" class="kline-image" />
    </div>

    <div class="yinyang-cards">
      <div class="yinyang-card yang-card">
        <div class="yinyang-card-header">
          <span class="yinyang-icon yang-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="6" y="2" width="8" height="16" rx="1" fill="#ef4444"/><line x1="10" y1="0" x2="10" y2="2" stroke="#ef4444" stroke-width="1.5"/><line x1="10" y1="18" x2="10" y2="20" stroke="#ef4444" stroke-width="1.5"/></svg>
          </span>
          <h2>阳线 — 红色（上涨）</h2>
        </div>
        <p>收盘价<span class="up-red"><strong>高于</strong></span>开盘价，表示买方（多头）力量强于卖方（空头），市场情绪偏向乐观。在中国股市中，阳线用<span class="up-red"><strong>红色</strong></span>表示。</p>
        <table>
          <thead>
            <tr><th>属性</th><th>说明</th></tr>
          </thead>
          <tbody>
            <tr><td>开盘价</td><td>在实体<strong>下方</strong></td></tr>
            <tr><td>收盘价</td><td>在实体<strong>上方</strong></td></tr>
            <tr><td>实体颜色</td><td><span class="up-red"><strong>红色（或空心）</strong></span></td></tr>
          </tbody>
        </table>
      </div>

      <div class="yinyang-card yin-card">
        <div class="yinyang-card-header">
          <span class="yinyang-icon yin-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="6" y="2" width="8" height="16" rx="1" fill="#22c55e"/><line x1="10" y1="0" x2="10" y2="2" stroke="#22c55e" stroke-width="1.5"/><line x1="10" y1="18" x2="10" y2="20" stroke="#22c55e" stroke-width="1.5"/></svg>
          </span>
          <h2>阴线 — 绿色（下跌）</h2>
        </div>
        <p>收盘价<span class="down-green"><strong>低于</strong></span>开盘价，表示卖方（空头）力量强于买方（多头），市场情绪偏向悲观。在中国股市中，阴线用<span class="down-green"><strong>绿色</strong></span>表示。</p>
        <table>
          <thead>
            <tr><th>属性</th><th>说明</th></tr>
          </thead>
          <tbody>
            <tr><td>开盘价</td><td>在实体<strong>上方</strong></td></tr>
            <tr><td>收盘价</td><td>在实体<strong>下方</strong></td></tr>
            <tr><td>实体颜色</td><td><span class="down-green"><strong>绿色（或实心）</strong></span></td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="callout-tip">
      <strong>国内 vs 国际配色差异</strong>
      <p>中国 A 股市场（以及日本、台湾等亚洲市场）使用<span class="up-red"><strong>红涨绿跌</strong></span>的配色，源于中国文化中红色代表喜庆和上涨。而欧美市场通常使用<span class="down-green"><strong>绿涨红跌</strong></span>（绿色代表利润，红色代表亏损）。<strong>本教程统一使用国内标准（红涨绿跌）</strong>。</p>
    </div>

    <h2>实体与影线</h2>
    <p>开盘价与收盘价之间的矩形部分称为<strong>实体（Body）</strong>。实体上方和下方的细线称为<strong>影线（Shadow/Wick）</strong>：</p>
    <ul>
      <li><strong>上影线</strong>：实体上端到最高价的部分。长上影线说明上方抛压重，买方曾将价格推高但被卖方打回。</li>
      <li><strong>下影线</strong>：实体下端到最低价的部分。长下影线说明下方支撑强，卖方曾将价格压低但被买方拉回。</li>
      <li><strong>实体大小</strong>：实体越长，说明多空某一方的主导力量越强；实体越短，说明多空分歧小或处于均衡状态。</li>
    </ul>
  </div>
</template>

<script setup>
import klineImg from '~/assets/img/kline.jpeg'
</script>
