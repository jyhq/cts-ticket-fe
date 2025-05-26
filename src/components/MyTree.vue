<template>
  <template v-for="item in data" :key="'side_' + String(item.name)">
    <el-sub-menu v-if="item.children?.length" :index="parentPath + item.path">
      <template #title>
        <el-icon v-if="item.meta?.icon"><component :is="item.meta.icon" /></el-icon>
        <span>{{ $t(`message.routes.${String(item.name)}`) }}</span>
      </template>
      <MyTree :data="item.children" :parentPath="item.path + '/'" />
    </el-sub-menu>

    <el-menu-item v-else :index="parentPath + item.path">
      <el-icon v-if="item.meta?.icon"><component :is="item.meta.icon" /></el-icon>
      <template #title>{{ $t(`message.routes.${String(item.name)}`) }}</template>
    </el-menu-item>
  </template>
</template>

<script setup lang="ts">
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
console.debug('t2')
</script>
