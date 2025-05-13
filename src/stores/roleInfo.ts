import { defineStore } from 'pinia'
import { localCache } from './cache'
import { userApi } from '@/api/user'
import { ProtectedRoutes } from '@/settings/routes'
import { STORE_KEYS } from '@/const'

export const useRoleStore = defineStore(STORE_KEYS.ROLE_STORE, {
  state: () => ({
    permissions: localCache.get(STORE_KEYS.ROLE_PERMISSION) || [],
    lastUpdateTime: localCache.get(STORE_KEYS.ROLE_LAST_UPDATE_TIME) || 0,
  }),

  getters: {
    isExpired: (state) => Date.now() - state.lastUpdateTime > 1000 * 60 * 30,
    addRoutes: (state) =>
      state.permissions.map((permission: string) => ProtectedRoutes.getRouteByName(permission)),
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

    reset() {
      this.$reset()
    },
  },
})
