import type { App } from 'vue'
import { usePermissionStore } from './permission'
import { useAuthStore } from './userInfo'
import { createPinia } from 'pinia'

class UseStore {
  static instance: UseStore
  authStore: ReturnType<typeof useAuthStore>
  permissionStore: ReturnType<typeof usePermissionStore>

  constructor() {
    this.authStore = useAuthStore()
    this.permissionStore = usePermissionStore()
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
