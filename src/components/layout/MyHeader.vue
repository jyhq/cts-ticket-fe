<template>
  <el-header class="header">
    <span>Header</span>
    <el-color-picker
      v-model="color"
      show-alpha
      :predefine="predefineColors"
      @change="themeStore.changePrimary(color)"
    />
  </el-header>
</template>

<script setup lang="ts">
import { useThemeStore } from '@/stores'
import { ref } from 'vue'

const themeStore = useThemeStore()
const color = ref(themeStore.primary)
const predefineColors = ref(themeStore.list)
</script>

<style lang="scss">
@use '/src/assets/styles/index.scss' as *;

.header {
  background-color: $color-primary;
  display: flex;
  align-items: center;
  color: $color-white;
}
</style>
