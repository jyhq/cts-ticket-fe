<template>
  <el-container>
    <MySide />
    <el-container class="layout-container">
      <MyHeader />
      <MyMain
    /></el-container>
  </el-container>
</template>

<script setup lang="ts">
import MySide from '@/components/layout/MySide.vue'
import MyHeader from '@/components/layout/MyHeader.vue'
import MyMain from '@/components/layout/MyMain.vue'
</script>

<style scoped lang="scss">
@use '/src/assets/styles/index.scss' as *;
</style>
