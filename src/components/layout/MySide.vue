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
    <div class="side-bottom el-menu-item" @click="logout">
      <el-icon><SwitchButton /></el-icon>
      <span v-show="!pageStore.sideOpen">logout</span>
    </div>
  </el-aside>
</template>

<script lang="ts" setup>
import { usePageStore, storeActions } from '@/stores'
import MyTree from '../MyTree.vue'
import { ProtectedRoutes } from '@/router'
import { SwitchButton } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const pageStore = usePageStore()
const logout = () => {
  ElMessageBox.confirm('logout. Continue?', 'Warning', {
    confirmButtonText: 'OK',
    cancelButtonText: 'Cancel',
    type: 'warning',
  })
    .then(() => {
      storeActions.logout()
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: 'logout canceled',
      })
    })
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
    width: auto;
    border-top: 1px solid $color-light;
    padding: 0 0 0 20px;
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
