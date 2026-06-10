export interface SidebarItem {
  text: string
  name?: string
  link: string
}

export interface SidebarGroup {
  text: string
  collapsed?: boolean
  name?: string
  items: (SidebarItem | SidebarGroup)[]
}

export function flattenItems(items: (SidebarItem | SidebarGroup)[]): SidebarItem[] {
  const result: SidebarItem[] = []
  for (const item of items) {
    if ('link' in item) {
      result.push(item)
    } else {
      result.push(...flattenItems(item.items))
    }
  }
  return result
}

export function useSidebar() {
  const sidebarItems: SidebarGroup[] = [
    {
      text: '期货知识',
      collapsed: false,
      name: 'futures',
      items: [
        { text: '期货入门', link: '/futures' },
      ],
    },
    {
      text: '股票知识',
      collapsed: false,
      name: 'stocks',
      items: [
        { text: '课程介绍', link: '/stocks' },
        {
          text: '认知筑基',
          collapsed: false,
          items: [
            { text: '股票交易的由来', link: '/stocks/cognition/origin' },
            { text: '股市世界观', link: '/stocks/cognition/worldview' },
            { text: '交易规则', link: '/stocks/cognition/rules' },
          ],
        },
        {
          text: '技术分析',
          collapsed: false,
          items: [
            { text: 'K线-概述', link: '/stocks/technical/kline/overview' },
            { text: 'K线-阳线与阴线', link: '/stocks/technical/kline/yinyang' },
            { text: 'K线-单根K线形态', link: '/stocks/technical/kline/single' },
            { text: 'K线-组合形态', link: '/stocks/technical/kline/combo' },
            { text: '量价-量价关系', link: '/stocks/technical/volume/relation' },
            { text: '量价-成交量本质', link: '/stocks/technical/volume/essence' },
            { text: '量价-核心量价模型', link: '/stocks/technical/volume/model' },
            { text: '量价-量价背离', link: '/stocks/technical/volume/divergence' },
            { text: '量价-实战', link: '/stocks/technical/volume/practice' },
            { text: '均线-概览', link: '/stocks/technical/ma/overview' },
            { text: '均线-各周期含义', link: '/stocks/technical/ma/periods' },
            { text: '均线-形态实战', link: '/stocks/technical/ma/formation' },
            { text: '均线-支撑与压力', link: '/stocks/technical/ma/support' },
            { text: '均线-金叉死叉实战', link: '/stocks/technical/ma/cross' },
            { text: '常用指标解析', link: '/stocks/technical/ma/indicators' },
          ],
        },
        {
          text: '基本面分析',
          collapsed: false,
          items: [
            { text: '炒股就是买公司', link: '/stocks/fundamental/core' },
            { text: '三大财务报表', link: '/stocks/fundamental/statements' },
            { text: '核心选股指标', link: '/stocks/fundamental/metrics' },
            { text: '行业与宏观认知', link: '/stocks/fundamental/macro' },
          ],
        },
        {
          text: '风控与仓位',
          collapsed: false,
          items: [
            { text: '股市风控终极逻辑', link: '/stocks/risk/logic' },
            { text: '仓位管理体系', link: '/stocks/risk/position' },
            { text: '止损与止盈铁律', link: '/stocks/risk/stop' },
            { text: '散户禁忌清单', link: '/stocks/risk/taboo' },
          ],
        },
        {
          text: '实盘交易',
          collapsed: false,
          items: [
            { text: '模拟盘训练体系', link: '/stocks/practice/simulation' },
            { text: '小资金实盘策略', link: '/stocks/practice/small-capital' },
            { text: '交易复盘体系', link: '/stocks/practice/review' },
          ],
        },
        {
          text: '系统成型',
          collapsed: false,
          items: [
            { text: '完整交易系统搭建', link: '/stocks/system/build' },
            { text: '主流交易流派选择', link: '/stocks/system/styles' },
            { text: '长期复利与财富进阶', link: '/stocks/system/compound' },
          ],
        },
      ],
    },
  ]

  const allItems = flattenItems(sidebarItems)

  return { sidebarItems, allItems }
}
