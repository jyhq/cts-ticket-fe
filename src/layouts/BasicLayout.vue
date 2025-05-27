<template>
  <el-container class="layout-container">
    <MyHeaderOut />
    <MyMain />
    <MyFooter />
  </el-container>
</template>

<script setup lang="ts">
import MyHeaderOut from '@/components/layout/MyHeaderOut.vue'
import MyMain from '@/components/layout/MyMain.vue'
import MyFooter from '@/components/layout/MyFooter.vue'
</script>

<style scoped lang="scss">
@use '/src/assets/styles/index.scss' as *;
</style>
