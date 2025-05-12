import { defineStore } from 'pinia'
import { UseRouter } from '@/router'
import { localCache, sessionCache } from './cache'
import { userApi } from '@/api/user'
import { ElMessage } from 'element-plus'
import type { UserInfo } from '@/types/response'
import { BasicRoutes } from '@/settings/routes'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: sessionCache.get('accessToken') || '',
    refreshToken: localCache.get('refreshToken') || '',
    username: localCache.get('username') || '',
    userInfo: (localCache.get('userInfo') || null) as UserInfo | null,
    lastUpdateTime: localCache.get('userLastUpdateTime') || 0,
  }),

  getters: {
    isAuthenticated: (state) => !!state.accessToken,
    isAdmin: (state) => state.userInfo?.roles?.includes('admin'),
    isExpired: (state) => Date.now() - state.lastUpdateTime > 1000 * 60 * 30,
    roles: (state) => state.userInfo?.roles || [],
  },

  actions: {
    async login(credentials: { username: string; password: string }): Promise<void> {
      try {
        const { accessToken, refreshToken } = (await userApi.login(credentials)).data

        this.accessToken = accessToken
        this.refreshToken = refreshToken
        this.username = credentials.username

        sessionCache.set('accessToken', accessToken)
        localCache.set('refreshToken', refreshToken)
        localCache.set('username', credentials.username)

        const userinfo = await this.getUserInfo()
        if (!userinfo) {
          ElMessage.error('get user info failed')
          this.logout()
          return
        }
        const router = UseRouter.getInstance().router
        router.push(BasicRoutes.home)
      } catch (error) {
        ElMessage.error('login failed')
        this.logout()
      }
    },

    async getUserInfo() {
      if (!this.accessToken) return

      const userinfo = (await userApi.getUserInfo(this.username)).data
      this.userInfo = userinfo
      localCache.set('userInfo', userinfo)
      localCache.set('userLastUpdateTime', Date.now())
      return userinfo
    },

    async getAccessToken() {
      try {
        const { accessToken } = (await userApi.refreshToken(this.refreshToken)).data
        this.accessToken = accessToken
        sessionCache.set('accessToken', accessToken)
        return { accessToken }
      } catch (error) {
        this.logout()
        throw error
      }
    },

    async logout() {
      try {
        const username = this.username
        if (username) {
          await userApi.logout(username)
        }
      } finally {
        this.clearAuth()
        console.debug('logout')
      }
    },

    clearAuth() {
      this.accessToken = ''
      this.refreshToken = ''

      sessionCache.remove('accessToken')
      localCache.remove('refreshToken')
      const router = UseRouter.getInstance().router
      router.push(BasicRoutes.login)
    },
  },
})
