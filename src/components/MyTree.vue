<template>
  <template v-for="item in data" :key="'side_' + String(item.name)">
    <el-sub-menu
      :ref="(el: MenuItemInstance | null) => registerTourRef(item, el)"
      v-if="item.children?.length"
      :index="parentPath + item.path"
    >
      <template #title>
        <el-icon v-if="item.meta?.icon"><component :is="item.meta.icon" /></el-icon>
        <span>{{ $t(`routes.${String(item.name)}`) }}</span>
      </template>
      <MyTree :data="item.children" :parentPath="item.path + '/'" />
    </el-sub-menu>

    <el-menu-item v-else :index="parentPath + item.path">
      <el-icon v-if="item.meta?.icon"><component :is="item.meta.icon" /></el-icon>
      <template #title>{{ $t(`routes.${String(item.name)}`) }}</template>
    </el-menu-item>
  </template>
</template>

<script setup lang="ts">
import { usePageStore } from '@/stores'
import type { MenuItemInstance } from 'element-plus'
import type { RouteRecordRaw } from 'vue-router'

defineProps({
  data: {
    type: Array as () => RouteRecordRaw[],
    required: true,
    default: () => [],
  },
  parentPath: {
    type: String,
    default: '',
  },
})

const pageStore = usePageStore()
const registerTourRef = (item: RouteRecordRaw, el: MenuItemInstance | null) => {
  if (!el || !item.meta?.inTour) return
  pageStore.registerButton(el.$el, 1)
}
</script>
