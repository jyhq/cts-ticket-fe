<template>
  <el-aside class="side" width="auto">
    <div class="side-top"></div>
    <el-scrollbar class="side-middle">
      <el-menu
        class="el-menu-vertical-demo"
        :collapse="pageStore.sideOpen"
        :router="true"
        :default-active="pageStore.sideActive"
        @select="pageStore.setSideActive"
      >
        <MyTree :data="ProtectedRoutes.SELF.children"></MyTree>
      </el-menu>
    </el-scrollbar>
    <div class="side-bottom"></div>
  </el-aside>
</template>

<script lang="ts" setup>
import { usePageStore } from '@/stores'
import MyTree from '../MyTree.vue'
import { ProtectedRoutes } from '@/router'

const pageStore = usePageStore()
</script>

<style scoped lang="scss">
@use '/src/assets/styles/customVar.scss' as *;

.side {
  background-color: $color-main;
  height: 100vh;

  &-top {
    height: 60px;
  }
  &-middle {
    height: calc(100% - 120px);
    overflow: auto;
  }
  &-bottom {
    height: 60px;
  }
}
.el-menu-vertical-demo {
  border: none;
  --el-menu-bg-color: transparent;

  &:not(.el-menu--collapse) {
    width: 100%;
    min-height: 400px;
  }
}
</style>
