<template>
  <div :class="{ dark: isDark }">
    <!-- Top Nav Bar -->
    <header class="top-nav">
      <div class="nav-inner">
        <NuxtLink to="/" class="logo">
          <span class="logo-icon">S</span>
          <span class="logo-text">StockLearn</span>
        </NuxtLink>
        <nav class="nav-links" :class="{ 'nav-links--guide': isStocksRoute || isFuturesRoute }">
          <NuxtLink v-if="!isStocksRoute && !isFuturesRoute" to="/">首页</NuxtLink>
          <NuxtLink to="/futures" :class="{ 'router-link-active': isFuturesRoute }">期货知识</NuxtLink>
          <NuxtLink to="/stocks" :class="{ 'router-link-active': isStocksRoute }">股票知识</NuxtLink>
        </nav>
        <div class="nav-actions">
          <button class="sidebar-toggle" @click="toggleMobileSidebar" aria-label="菜单">
            ☰
          </button>
          <button class="theme-toggle" @click="toggleTheme" aria-label="主题切换">
            {{ isDark ? '☀' : '☾' }}
          </button>
        </div>
      </div>
    </header>

    <div class="main-wrapper">
      <!-- Mobile overlay -->
      <div v-if="mobileSidebarOpen" class="sidebar-overlay" @click="mobileSidebarOpen = false" />

      <!-- Sidebar -->
      <aside class="sidebar" :class="{ 'mobile-open': mobileSidebarOpen }">
        <nav class="sidebar-nav">
          <template v-for="item in filteredSidebarItems" :key="item.text">
            <template v-if="'link' in item">
              <NuxtLink :to="item.link" class="sidebar-item">
                {{ item.text }}
              </NuxtLink>
            </template>
            <SidebarGroup v-else :group="item" />
          </template>
        </nav>
      </aside>

      <!-- Content -->
      <main class="content">
        <article class="doc-content">
          <slot />
        </article>
        <footer class="doc-footer">
          <div class="prev-next">
            <NuxtLink v-if="prevPage" :to="prevPage.link">← {{ prevPage.text }}</NuxtLink>
            <span v-else />
            <NuxtLink v-if="nextPage" :to="nextPage.link">{{ nextPage.text }} →</NuxtLink>
          </div>
          <p>StockLearn · 股票交易学习平台</p>
          <p>纯静态学习站点 · 数据仅供教育参考，不构成投资建议</p>
        </footer>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTheme } from '~/composables/useTheme'
import { useSidebar, flattenItems } from '~/composables/useSidebar'
import type { SidebarItem } from '~/composables/useSidebar'

const { isDark, toggleTheme } = useTheme()
const { sidebarItems } = useSidebar()
const route = useRoute()

const isStocksRoute = computed(() => route.path.startsWith('/stocks'))
const isFuturesRoute = computed(() => route.path.startsWith('/futures'))

// 根据顶部导航过滤侧边栏：只展示当前模块的子菜单
const filteredSidebarItems = computed(() => {
  const firstLevel = route.path.split('/')[1]
  const currentGroup = sidebarItems.find(g => g.name === firstLevel)
  return currentGroup ? currentGroup.items : sidebarItems
})

const filteredAllItems = computed(() => flattenItems(filteredSidebarItems.value))

const mobileSidebarOpen = ref(false)

function toggleMobileSidebar() {
  mobileSidebarOpen.value = !mobileSidebarOpen.value
}

// Close mobile sidebar on route change
watch(() => route.path, () => {
  mobileSidebarOpen.value = false
})

// Prev/Next navigation
const prevPage = computed<SidebarItem | null>(() => {
  const idx = filteredAllItems.value.findIndex(item => item.link === route.path)
  return idx > 0 ? (filteredAllItems.value[idx - 1] ?? null) : null
})

const nextPage = computed<SidebarItem | null>(() => {
  const idx = filteredAllItems.value.findIndex(item => item.link === route.path)
  return idx !== -1 && idx < filteredAllItems.value.length - 1 ? (filteredAllItems.value[idx + 1] ?? null) : null
})
</script>
