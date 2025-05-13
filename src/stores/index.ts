import type { App } from 'vue'
import roleInfo from './roleInfo'
import userInfo from './userInfo'
import { createPinia } from 'pinia'
import { getRouter } from '@/router'
import { BasicRoutes } from '@/settings/routes'

const useUserStore = userInfo
const useRoleStore = roleInfo

class storeActions {
  static async login(credentials: { username: string; password: string }) {
    await useUserStore().login(credentials)
    await useUserStore().getUserInfo()
    await useRoleStore().generateRoutes(useUserStore().roles)

    const router = getRouter()
    router.push(BasicRoutes.home)
  }
}

const setupStore = (app: App<Element>) => {
  app.use(createPinia())
}

export { setupStore, useUserStore, useRoleStore, storeActions }
