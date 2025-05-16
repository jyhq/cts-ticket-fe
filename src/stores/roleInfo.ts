import { defineStore } from 'pinia'
import { localCache } from './cache'
import { userApi } from '@/api/user'
import { STORE_KEYS } from '@/const'
import { ProtectedRoutes } from '@/router'
import type { RouteRecordRaw } from 'vue-router'

export default defineStore(STORE_KEYS.ROLE_STORE, {
  state: () => ({
    permissions: localCache.get<string[]>(STORE_KEYS.ROLE_PERMISSION) || [],
    lastUpdateTime: localCache.get<number>(STORE_KEYS.ROLE_LAST_UPDATE_TIME) || 0,
  }),

  getters: {
    isExpired: (state) => Date.now() - state.lastUpdateTime > 1000 * 60 * 30,
    // addRoutes: (state) =>
    //   state.permissions
    //     .map((permission: string) => ProtectedRoutes.getRouteByName(permission))
    //     .filter(Boolean),
  },

  actions: {
    async generateRoutes(roles: string[]): Promise<string[]> {
      const permissions: string[] = []

      for (const role of roles) {
        const roleInfo = (await userApi.getRoleInfo({ name: role })).data
        permissions.push(...roleInfo.insidePermissions)
      }
      this.permissions = permissions
      this.lastUpdateTime = Date.now()
      localCache.set(STORE_KEYS.ROLE_PERMISSION, permissions)
      localCache.set(STORE_KEYS.ROLE_LAST_UPDATE_TIME, this.lastUpdateTime)
      console.debug(STORE_KEYS.ROLE_PERMISSION, permissions)
      return permissions
    },

    refreshProtectedRoutes() {
      ProtectedRoutes.getRouteByName(this.permissions)
    },

    reset() {
      this.$reset()
    },
  },
})
