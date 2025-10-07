import { defineStore } from 'pinia'
import { localCache } from './cache'
import { STORE_KEYS } from '@/const'
import { ProtectedRoutes } from '@/router'

export default defineStore(STORE_KEYS.ROLE_STORE, {
  state: () => ({
    permissions: localCache.get<string[]>(STORE_KEYS.ROLE_PERMISSION) || [],
    lastUpdateTime: localCache.get<number>(STORE_KEYS.ROLE_LAST_UPDATE_TIME) || 0,
  }),

  getters: {
    isExpired: (state) => Date.now() - state.lastUpdateTime > 1000 * 60 * 30,
  },

  actions: {
    async generateRoutes(role: string): Promise<string[]> {
      let permissions: string[] = []
      if (role === 'admin') {
        permissions = ['ticketManagement', 'userManagement']
      } else {
        permissions = ['ticketManagement']
      }
      this.permissions = permissions
      this.lastUpdateTime = Date.now()
      localCache.set(STORE_KEYS.ROLE_PERMISSION, permissions)
      localCache.set(STORE_KEYS.ROLE_LAST_UPDATE_TIME, this.lastUpdateTime)
      console.debug(STORE_KEYS.ROLE_PERMISSION, permissions)
      console.debug('permissions', this.permissions)
      this.refreshProtectedRoutes()
      return permissions
    },

    refreshProtectedRoutes() {
      console.debug('refreshProtectedRoutes', this.permissions)
      ProtectedRoutes.getRouteByName(this.permissions)
    },

    reset() {
      localCache.remove(STORE_KEYS.ROLE_PERMISSION)
      localCache.remove(STORE_KEYS.ROLE_LAST_UPDATE_TIME)
      this.$reset()
    },
  },
})
