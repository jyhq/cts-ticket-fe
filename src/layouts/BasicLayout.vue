<template>
  <div class="common-layout">
    <el-container>
      <el-header class="header"><MyHeader /></el-header>
      <el-main><RouterView /></el-main>
      <el-footer>Footer</el-footer>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import MyHeader from '@/components/layout/MyHeader.vue'
</script>

<style>
.header {
  background-color: blue;
}
</style>
