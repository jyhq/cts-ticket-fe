// stores/permission.ts
import { defineStore } from 'pinia'
import { localCache } from './cache'
import { userApi } from '@/api/user'
import { ProtectedRoutes } from '@/settings/routes'

export const usePermissionStore = defineStore('permission', {
  state: () => ({
    permissions: localCache.get('permissions') || [],
    lastUpdateTime: localCache.get('lastUpdateTime') || 0,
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
      localCache.set('permissions', permissions)
      localCache.set('lastUpdateTime', this.lastUpdateTime)
      console.debug('permissions', permissions)
      return permissions
    },

    reset() {
      this.$reset()
    },
  },
})
