import type { App } from 'vue'
import roleInfo from './roleInfo'
import userInfo from './userInfo'
import theme from './theme'
import pageState from './pageState'
import { createPinia } from 'pinia'
import { AppRoutes, BasicRoutes, getRouter, ProtectedRoutes } from '@/router'

const useUserStore = userInfo
const useRoleStore = roleInfo
const useThemeStore = theme
const usePageStore = pageState

class storeActions {
  static async login(credentials: { email: string; password: string }) {
    await useUserStore().login(credentials)
    await useUserStore().getUserInfo()
    // await useRoleStore().generateRoutes(useUserStore().roles)

    const router = getRouter()
    router.push(usePageStore().sideActive)
  }

  static async logout() {
    await useUserStore().logout()
    await useRoleStore().reset()
    const router = getRouter()
    router.push(BasicRoutes.login)
  }
}

const setupStore = (app: App<Element>) => {
  app.use(createPinia())
  useThemeStore().changePrimary()
}

export { setupStore, useUserStore, useRoleStore, useThemeStore, usePageStore, storeActions }
