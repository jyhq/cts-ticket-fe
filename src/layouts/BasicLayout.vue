<template>
  <div class="common-layout">
    <el-container class="layout-container">
      <el-header class="header"><MyHeader /></el-header>
      <el-main class="main-content"><RouterView /></el-main>
      <el-footer class="footer">Footer</el-footer>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import MyHeader from '@/components/layout/MyHeader.vue'
</script>

<style lang="scss">
@use 'sass:map';
// 使用 Element Plus 的 SCSS 变量
@use '/node_modules/element-plus/theme-chalk/src/mixins/mixins' as *;
@use '/node_modules/element-plus/theme-chalk/src/common/var' as *;

.layout-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  .header,
  .footer {
    // @include background-color('primary');
    background-color: map.get(map.get($colors, 'primary'), 'base');
    height: 60px;
    display: flex;
    align-items: center;
    padding: 0 20px;
    color: map.get($colors, 'white');
  }

  .main-content {
    flex: 1;
    padding: 20px;
  }

  .footer {
    margin-top: auto; // 这将使 footer 保持在底部
  }
}
</style>
