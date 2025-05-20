import type { App } from 'vue'
import roleInfo from './roleInfo'
import userInfo from './userInfo'
import theme from './theme'
import { createPinia } from 'pinia'
import { getRouter, ProtectedRoutes } from '@/router'

const useUserStore = userInfo
const useRoleStore = roleInfo
const useThemeStore = theme

class storeActions {
  static async login(credentials: { username: string; password: string }) {
    await useUserStore().login(credentials)
    await useUserStore().getUserInfo()
    await useRoleStore().generateRoutes(useUserStore().roles)

    const router = getRouter()
    router.push(ProtectedRoutes.user.home)
  }
}

const setupStore = (app: App<Element>) => {
  app.use(createPinia())
  useThemeStore().changePrimary()
}

export { setupStore, useUserStore, useRoleStore, useThemeStore, storeActions }
