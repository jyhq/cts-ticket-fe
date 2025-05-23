<template>
  <el-aside class="side" width="auto">
    <div class="side-top"></div>
    <el-scrollbar class="side-middle">
      <el-menu
        default-active="2"
        class="el-menu-vertical-demo"
        :collapse="pageStore.sideOpen"
        @open="handleOpen"
        @close="handleClose"
      >
        <el-sub-menu index="1">
          <template #title>
            <el-icon><location /></el-icon>
            <span>User</span>
          </template>
          <el-menu-item-group>
            <template #title><span>Group One</span></template>
            <el-menu-item index="1-1">item one</el-menu-item>
            <el-menu-item index="1-2">item two</el-menu-item>
          </el-menu-item-group>
        </el-sub-menu>
        <el-menu-item index="2">
          <el-icon><icon-menu /></el-icon>
          <template #title>Navigator Two</template>
        </el-menu-item>
      </el-menu>
    </el-scrollbar>
    <div class="side-bottom"></div>
  </el-aside>
</template>

<script lang="ts" setup>
import { Menu as IconMenu, Location } from '@element-plus/icons-vue'
import { usePageStore } from '@/stores'

const pageStore = usePageStore()
const handleOpen = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}
const handleClose = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}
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
