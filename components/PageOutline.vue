<template>
  <div class="page-outline-wrapper">
    <div class="outline-title">本页目录</div>
    <nav class="outline-nav">
      <ul class="outline-list">
        <li
          v-for="item in data"
          :key="item.id"
          :class="['outline-item', `level-${item.level}`]"
        >
          <a
            :href="`#${item.id}`"
            :class="{ active: activeId === item.id }"
            @click.prevent="scrollTo(item.id)"
          >
            {{ item.title }}
          </a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface OutlineItem {
  id: string
  title: string
  level: number
}

const props = defineProps<{
  data: OutlineItem[]
}>()

const activeId = ref('')

const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (el) {
    // Smooth scroll to the element
    const y = el.getBoundingClientRect().top + window.scrollY - 80 // offset for fixed header
    window.scrollTo({ top: y, behavior: 'smooth' })
    
    // Update hash without scrolling
    history.pushState(null, '', `#${id}`)
    activeId.value = id
  }
}

const onScroll = () => {
  if (!props.data || props.data.length === 0) return

  const headings = props.data
    .map(item => document.getElementById(item.id))
    .filter(Boolean) as HTMLElement[]

  if (headings.length === 0) return

  let currentId = ''
  
  // Find the last heading that is above the middle of the viewport
  for (const heading of headings) {
    const rect = heading.getBoundingClientRect()
    // 120 is roughly header height + some offset
    if (rect.top <= 120) {
      currentId = heading.id
    } else {
      break
    }
  }

  // If we are at the top of the page, highlight the first item
  if (!currentId && headings.length > 0) {
    currentId = headings[0]!.id
  }

  // Check if reached bottom of the page
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10) {
    currentId = headings[headings.length - 1]!.id
  }

  if (currentId) {
    activeId.value = currentId
  }
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  // Initial check
  setTimeout(onScroll, 100)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.page-outline-wrapper {
  position: fixed;
  top: 88px;
  right: 24px;
  width: 240px;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
  padding-left: 16px;
  border-left: 1px solid var(--vp-c-divider);
  display: none;
  z-index: 10;
}

@media (min-width: 1280px) {
  .page-outline-wrapper {
    display: block;
  }
}

.outline-title {
  font-weight: 600;
  margin-bottom: 12px;
  font-size: 14px;
  color: var(--vp-c-text-1);
}

.outline-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.outline-item {
  margin-bottom: 6px;
}

.outline-item a {
  display: block;
  color: var(--vp-c-text-2);
  text-decoration: none;
  font-size: 13px;
  line-height: 1.6;
  transition: color 0.2s;
  padding-left: 8px;
  border-left: 2px solid transparent;
  margin-left: -17px; /* Align border with the wrapper's border-left */
}

/* Adjust indentations based on heading levels */
.outline-item.level-2 a {
  padding-left: 16px;
}

.outline-item.level-3 a {
  padding-left: 28px;
}

.outline-item.level-4 a {
  padding-left: 40px;
}

.outline-item a:hover {
  color: var(--vp-c-brand-1);
}

.outline-item a.active {
  color: var(--vp-c-brand-1);
  border-left-color: var(--vp-c-brand-1);
  font-weight: 500;
}

/* Custom scrollbar for outline */
.page-outline-wrapper::-webkit-scrollbar {
  width: 4px;
}
.page-outline-wrapper::-webkit-scrollbar-track {
  background: transparent;
}
.page-outline-wrapper::-webkit-scrollbar-thumb {
  background: rgba(150, 150, 150, 0.2);
  border-radius: 2px;
}
.page-outline-wrapper::-webkit-scrollbar-thumb:hover {
  background: rgba(150, 150, 150, 0.4);
}
</style>
