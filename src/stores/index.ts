import type { App } from 'vue'
import { useRoleStore } from './roleInfo'
import { useUserStore } from './userInfo'
import { createPinia } from 'pinia'

class UseStore {
  static instance: UseStore
  authStore: ReturnType<typeof useUserStore>
  permissionStore: ReturnType<typeof useRoleStore>

  constructor() {
    this.authStore = useUserStore()
    this.permissionStore = useRoleStore()
  }

  static getInstance(): UseStore {
    if (!UseStore.instance) {
      UseStore.instance = new UseStore()
    }
    return UseStore.instance
  }

  async login(credentials: { username: string; password: string }) {
    await UseStore.getInstance().authStore.login(credentials)
    await UseStore.getInstance().permissionStore.generateRoutes(
      UseStore.getInstance().authStore.roles,
    )
  }
}

const setupStore = (app: App<Element>) => {
  app.use(createPinia())
}

const useStore = () => UseStore.getInstance()

export { setupStore, useStore }
