import type { App } from 'vue'
import roleInfo from './roleInfo'
import userInfo from './userInfo'
import theme from './theme'
import pageState from './pageState'
import { createPinia } from 'pinia'
import { BasicRoutes, getRouter } from '@/router'
import ticket from './ticket'

const useUserStore = userInfo
const useRoleStore = roleInfo
const useThemeStore = theme
const usePageStore = pageState
const useTicketStore = ticket

class storeActions {
  static async login(credentials: { email: string; password: string }) {
    await useUserStore().login(credentials)
    await useUserStore().getUserInfo()
    await useRoleStore().generateRoutes(useUserStore().userInfo?.role || '')

    const router = getRouter()
    router.push(usePageStore().sideActive)
  }

  static async register(credentials: { email: string; password: string; role: string }) {
    await useUserStore().register(credentials)
    await useUserStore().getUserInfo()
    await useRoleStore().generateRoutes(useUserStore().userInfo?.role || '')

    const router = getRouter()
    router.push(usePageStore().sideActive)
  }

  static async logout() {
    await useUserStore().logout()
    await useRoleStore().reset()
    await usePageStore().reset()
    await useThemeStore().reset()

    const router = getRouter()
    router.push(BasicRoutes.login)
  }

  static async createTicket(params: CreateTicketParams) {
    await useTicketStore().create(params)
  }

  static async getTicketList() {
    await useTicketStore().getList()
  }

  static async getUserList() {
    await useUserStore().getList()
  }
}

const setupStore = (app: App<Element>) => {
  app.use(createPinia())
  useThemeStore().changePrimary()
}

export {
  setupStore,
  useUserStore,
  useRoleStore,
  useThemeStore,
  usePageStore,
  storeActions,
  useTicketStore,
}
