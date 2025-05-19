<template>
  <div class="common-layout">
    <el-container>
      <MySide />
      <BasicLayout />
    </el-container>
  </div>
</template>

<script setup lang="ts">
import MySide from '@/components/layout/MySide.vue'
import BasicLayout from './BasicLayout.vue'
</script>
