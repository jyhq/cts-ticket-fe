<template>
  <el-table border :data="data" style="width: 100%; height: 100%" max-height="100%">
    <el-table-column fixed :prop="menu[0]" :label="menu[0]" min-width="200" />
    <el-table-column
      v-for="item in menu.slice(1, menu.length - 1)"
      :key="item"
      :prop="item"
      :label="item"
      min-width="200"
    />
    <el-table-column
      fixed="right"
      :prop="menu[menu.length - 1]"
      :label="menu[menu.length - 1]"
      min-width="150"
    />
  </el-table>
</template>

<script lang="ts" setup>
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
