# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

股票交易基础知识学习项目，使用 Nuxt 4 + Vue 3 + ECharts + Tailwind CSS v4 + Animate.css 构建。通过 K 线图、动画图表和配文讲解，帮助用户理解股票交易中各项指标数据的含义。后续会扩展期货等相关知识。

## 技术栈

| 技术 | 用途 | 引入方式 |
|------|------|----------|
| **Nuxt 4** | Vue 框架，文件系统路由、布局系统、自动导入 | npm (`nuxt`) |
| **Vue 3** | 交互组件（ECharts 图表封装等） | Nuxt 内置 |
| **ECharts** | K 线图（candlestick）及其他技术指标图表 | npm (`echarts`) |
| **Tailwind CSS v4** | 全局样式框架 | npm (`tailwindcss` + `@tailwindcss/vite`) |
| **Animate.css** | CSS 动画库，用于页面过渡和内容动画 | npm (`animate.css`) |
| **VueUse** | Vue 组合式工具库（主题切换等） | npm (`@vueuse/core`) |

- **构建方式**：`npm run dev` 启动开发服务器，`npm run build` 构建生产版本，`npm run generate` 生成静态站点
- **无需 CDN**，全部依赖通过 npm 管理
- **SSR 已关闭**（`ssr: false`），因为 ECharts 依赖浏览器 API

## 设计规范

- **最大宽度**：内容区域最大宽度 1400px
- **响应式**：侧边栏在 960px 以下自动隐藏，支持移动端
- **明暗主题**：使用 `@vueuse/core` 的 `useDark` 实现，默认暗色模式
  - 暗色模式（默认）：深黑蓝背景 `#020617`，金色强调 `#f5b82e`
  - 亮色模式：浅灰白背景
- **红涨绿跌**：国内 A 股市场惯例，红色 `#ef4444` 表示上涨（阳线），绿色 `#22c55e` 表示下跌（阴线）。所有图表和文字描述必须统一使用此标准

## 项目结构

```
/
├── nuxt.config.ts                   # Nuxt 配置（Tailwind 插件、head 元数据等）
├── package.json                     # npm 配置
├── app.vue                          # （未使用，直接使用 layouts/default.vue）
├── assets/
│   └── css/
│       └── main.css                 # 全局样式（品牌色、暗/亮主题、布局、组件样式）
├── components/
│   ├── ECharts.vue                  # ECharts 图表封装组件（自动导入为 <ECharts>）
│   └── SidebarGroup.vue             # 侧边栏递归折叠组组件
├── composables/
│   ├── useSidebar.ts                # 侧边栏导航数据结构
│   └── useTheme.ts                  # 明暗主题切换逻辑
├── layouts/
│   └── default.vue                  # 默认布局（顶栏 + 侧边栏 + 内容 + 页脚）
├── pages/
│   ├── index.vue                    # 首页（Hero + 功能卡片 + K线预览）
│   └── guide/
│       ├── index.vue                # 课程介绍
│       ├── origin.vue               # 股票交易的由来
│       ├── worldview.vue            # 股市世界观
│       ├── rules.vue                # 交易规则
│       ├── volume.vue               # 成交量
│       ├── macd.vue                 # MACD 指标
│       ├── rsi.vue                  # RSI 指标
│       ├── kdj.vue                  # KDJ 指标
│       ├── boll.vue                 # 布林带
│       ├── ma.vue                   # 均线系统
│       ├── strategy.vue             # 交易策略
│       ├── risk.vue                 # 风险控制
│       ├── psychology.vue           # 交易心理
│       └── kline/
│           ├── overview.vue         # K线概述
│           ├── yinyang.vue          # 阳线与阴线
│           ├── single.vue           # 单根K线形态
│           └── combo.vue            # K线组合形态
├── utils/
│   └── chartData.ts                 # 图表数据生成工具函数
└── public/                          # 静态资源
```

## 运行方式

```bash
npm install        # 安装依赖
npm run dev        # 启动开发服务器（默认 http://localhost:5173）
npm run build      # 构建生产版本到 .output/
npm run generate   # 生成静态站点
npm run preview    # 预览构建结果
```

## 关键约定

- **ECharts 使用**：页面中直接使用 `<ECharts :option="option" />`，组件通过 Nuxt 自动导入，无需手动 import
- **图表数据**：从 `~/utils/chartData` 导入数据生成函数
- **Callout 提示框**：使用 `<div class="callout-tip">` 或 `<div class="callout-warning">`，不要使用 `::: tip` 语法
- **图标使用**：项目中所有图标统一使用自定义的纯色 SVG 图标，不使用 Emoji 或彩色图标库，以保证视觉风格统一。纯色 SVG 图标可通过主题色变量适配明暗模式
- **页面过渡**：Animate.css 的 fadeIn/fadeOut 动画已配置在页面切换中
- **创建/更新文档页面**：创建/更新文档页面时，需要在 `~/composables/useSidebar.ts` 中添加对应的导航项，并且文档页面中的内容必须包含 `PageOutline` 组件，用于生成目录列表

<!-- superpowers-zh:begin (do not edit between these markers) -->
# Superpowers-ZH 中文增强版

本项目已安装 superpowers-zh 技能框架（20 个 skills）。

## 核心规则

1. **收到任务时，先检查是否有匹配的 skill** — 哪怕只有 1% 的可能性也要检查
2. **设计先于编码** — 收到功能需求时，先用 brainstorming skill 做需求分析
3. **测试先于实现** — 写代码前先写测试（TDD）
4. **验证先于完成** — 声称完成前必须运行验证命令

## 可用 Skills

Skills 位于 `.claude/skills/` 目录，每个 skill 有独立的 `SKILL.md` 文件。

- **brainstorming**: 在任何创造性工作之前必须使用此技能——创建功能、构建组件、添加功能或修改行为。在实现之前先探索用户意图、需求和设计。
- **chinese-code-review**: 中文 review 沟通参考——话术模板、分级标注（必须修复/建议修改/仅供参考）、国内团队常见反模式应对。仅在用户显式 /chinese-code-review 时调用，不要根据上下文自动触发。
- **chinese-commit-conventions**: 中文 commit 与 changelog 配置参考——Conventional Commits 中文适配、commitlint/husky/commitizen 中文模板、conventional-changelog 中文配置。仅在用户显式 /chinese-commit-conventions 时调用，不要根据上下文自动触发。
- **chinese-documentation**: 中文文档排版参考——中英文空格、全半角标点、术语保留、链接格式、中文文案排版指北约定。仅在用户显式 /chinese-documentation 时调用，不要根据上下文自动触发。
- **chinese-git-workflow**: 国内 Git 平台配置参考——Gitee、Coding.net、极狐 GitLab、CNB 的 SSH/HTTPS/凭据/CI 接入差异与镜像同步配置。仅在用户显式 /chinese-git-workflow 时调用，不要根据上下文自动触发。
- **dispatching-parallel-agents**: 当面对 2 个以上可以独立进行、无共享状态或顺序依赖的任务时使用
- **executing-plans**: 当你有一份书面实现计划需要在单独的会话中执行，并设有审查检查点时使用
- **finishing-a-development-branch**: 当实现完成、所有测试通过、需要决定如何集成工作时使用——通过提供合并、PR 或清理等结构化选项来引导开发工作的收尾
- **mcp-builder**: MCP 服务器构建方法论 — 系统化构建生产级 MCP 工具，让 AI 助手连接外部能力
- **receiving-code-review**: 收到代码审查反馈后、实施建议之前使用，尤其当反馈不明确或技术上有疑问时——需要技术严谨性和验证，而非敷衍附和或盲目执行
- **requesting-code-review**: 完成任务、实现重要功能或合并前使用，用于验证工作成果是否符合要求
- **subagent-driven-development**: 当在当前会话中执行包含独立任务的实现计划时使用
- **systematic-debugging**: 遇到任何 bug、测试失败或异常行为时使用，在提出修复方案之前执行
- **test-driven-development**: 在实现任何功能或修复 bug 时使用，在编写实现代码之前
- **using-git-worktrees**: 当需要开始与当前工作区隔离的功能开发，或在执行实现计划之前使用——通过原生工具或 git worktree 回退机制确保隔离工作区存在
- **using-superpowers**: 在开始任何对话时使用——确立如何查找和使用技能，要求在任何响应（包括澄清性问题）之前调用 Skill 工具
- **verification-before-completion**: 在宣称工作完成、已修复或测试通过之前使用，在提交或创建 PR 之前——必须运行验证命令并确认输出后才能声称成功；始终用证据支撑断言
- **workflow-runner**: 在 Claude Code / OpenClaw / Cursor 中直接运行 agency-orchestrator YAML 工作流——无需 API key，使用当前会话的 LLM 作为执行引擎。当用户提供 .yaml 工作流文件或要求多角色协作完成任务时触发。
- **writing-plans**: 当你有规格说明或需求用于多步骤任务时使用，在动手写代码之前
- **writing-skills**: 当创建新技能、编辑现有技能或在部署前验证技能是否有效时使用

## 如何使用

当任务匹配某个 skill 时，使用 `Skill` 工具加载对应 skill 并严格遵循其流程。绝不要用 Read 工具读取 SKILL.md 文件。

如果你认为哪怕只有 1% 的可能性某个 skill 适用于你正在做的事情，你必须调用该 skill 检查。
<!-- superpowers-zh:end -->
