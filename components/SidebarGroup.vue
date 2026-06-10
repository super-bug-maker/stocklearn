<template>
  <div class="sidebar-group">
    <div 
      class="sidebar-group-title" 
      @click="toggle"
    >
      {{ group.text }}
      <span class="sidebar-group-arrow" :class="{ open: !collapsed }">▶</span>
    </div>
    <div v-if="!collapsed" class="sidebar-items">
      <template v-for="item in group.items" :key="item.text">
        <template v-if="'link' in item">
          <NuxtLink 
            :to="item.link" 
            class="sidebar-item"
          >
            {{ item.text }}
          </NuxtLink>
        </template>
        <SidebarGroup v-else :group="item" />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SidebarGroup } from '~/composables/useSidebar'

const props = defineProps<{ 
  group: SidebarGroup
}>()

const collapsed = ref(props.group.collapsed ?? false)
const toggle = () => { collapsed.value = !collapsed.value }
</script>
