<template>
  <el-header class="header">
    <div class="header-left">
      <div class="header-left-title el-menu-item" @click="router.push(BasicRoutes.about)">
        <img src="@/assets/svg/jz.svg" alt="Home" width="44" height="44" />
        <span>{{ appName }}</span>
      </div>
    </div>
    <div class="header-right">
      <MyLang />
    </div>
  </el-header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import MyLang from '@/components/MyLang.vue'
import { BasicRoutes, getRouter } from '@/router'

const router = getRouter()
const appName = ref(import.meta.env.VITE_APP_NAME)
</script>

<style scoped lang="scss">
@use '/src/assets/styles/customVar.scss' as *;

.header {
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  // border-bottom: 1px solid $color-main;
  padding: 0 !important;
  background-color: $color-light;

  &-left {
    height: 100%;

    .collapse-btn {
      height: 100%;
      border: none;
      border-radius: 0;
    }

    &-title {
      height: 59px;
      width: 200px;
      align-items: center;
      display: flex;
      gap: 10px;
      font-style: italic;
      font-weight: 900;
      font-size: 20px;
      padding: 0 0 0 10px;
    }
  }

  &-right {
    padding: 0 10px;
  }
}
</style>
