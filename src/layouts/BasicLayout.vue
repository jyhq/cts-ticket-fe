<template>
  <el-container class="layout-container">
    <MyHeader />
    <MyMain />
    <slot name="footer">
      <MyFooter />
    </slot>
  </el-container>
</template>

<script setup lang="ts">
import MyHeader from '@/components/layout/MyHeader.vue'
import MyMain from '@/components/layout/MyMain.vue'
import MyFooter from '@/components/layout/MyFooter.vue'
</script>

<style scoped lang="scss">
@use '/src/assets/styles/index.scss' as *;

.layout-container {
  min-height: 100vh;
  flex-direction: column;
}
</style>
