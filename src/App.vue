<template>
  <el-config-provider :locale="elementPlusLocales[pageStore.langActive]">
    <RouterView />
  </el-config-provider>
</template>

<script setup lang="ts">
import { ElConfigProvider } from 'element-plus'
import { usePageStore } from './stores'
import { elementPlusLocales } from './lang'

const pageStore = usePageStore()
</script>

<style scoped></style>
