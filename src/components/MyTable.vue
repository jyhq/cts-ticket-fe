<template>
  <el-table border :data="data" style="width: 100%; height: 100%" max-height="100%">
    <el-table-column fixed :prop="menu[0]" :label="menu[0]" min-width="200" />
    <el-table-column
      v-for="item in menu.slice(1, menu.length)"
      :key="item"
      :prop="item"
      :label="item"
      min-width="200"
    />
    <el-table-column
      v-if="userStore.userInfo?.role === 'admin'"
      fixed="right"
      prop="action"
      label="action"
      min-width="250"
    >
      <template #default="scope">
        <slot name="actions" :row="scope.row" :index="scope.$index"></slot>
      </template>
    </el-table-column>
  </el-table>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/stores'

const userStore = useUserStore()

defineProps({
  data: {
    type: Array as () => unknown[],
    required: true,
    default: () => [],
  },
  menu: {
    type: Array as () => string[],
    required: true,
    default: () => [],
  },
})
</script>
