<template>
  <el-aside class="side" width="auto">
    <div ref="aboutRef" class="side-top el-menu-item" @click="router.push(BasicRoutes.about)">
      <img src="@/assets/svg/jz.svg" alt="Home" width="44" height="44" />
      <span v-show="pageStore.sideTextShow">{{ appName }}</span>
    </div>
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
    <div ref="logoutRef" class="side-bottom el-menu-item" @click="logout">
      <el-icon><SwitchButton /></el-icon>
      <span v-show="pageStore.sideTextShow">{{ $t('logout.title') }}</span>
    </div>
  </el-aside>
</template>

<script lang="ts" setup>
import { usePageStore, storeActions } from '@/stores'
import MyTree from '../MyTree.vue'
import { BasicRoutes, getRouter, ProtectedRoutes } from '@/router'
import { SwitchButton } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const router = getRouter()
const pageStore = usePageStore()
const appName = ref(import.meta.env.VITE_APP_NAME)
const { t } = useI18n()

const logoutRef = ref('logout')
const aboutRef = ref('about')

const logout = () => {
  ElMessageBox.confirm(t('logout.confirm'), {
    type: 'warning',
  })
    .then(() => {
      storeActions.logout()
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: t('logout.cancel'),
      })
    })
}

onMounted(() => {
  pageStore.registerButton(logoutRef.value, 2)
  pageStore.registerButton(aboutRef.value, 3)
})
</script>

<style scoped lang="scss">
@use '/src/assets/styles/customVar.scss' as *;

.side {
  background-color: $color-main;
  height: 100vh;

  &-top {
    height: 60px;
    border-bottom: 1px solid $color-dark;
    align-items: center;
    display: flex;
    gap: 10px;
    font-style: italic;
    font-weight: 900;
    font-size: 20px;
    padding: 0 0 0 10px;
  }
  &-middle {
    height: calc(100% - 120px);
    overflow: auto;
  }
  &-bottom {
    height: 60px;
    width: auto;
    border-top: 1px solid $color-dark;
    padding: 0 0 0 20px;
  }
}
.el-menu-vertical-demo {
  border: none;
  --el-menu-bg-color: transparent;

  &:not(.el-menu--collapse) {
    width: 200px;
    min-height: 400px;
  }
}
</style>
