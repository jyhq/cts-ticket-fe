import { defineStore } from 'pinia'
import { localCache, sessionCache } from './cache'
import { userApi } from '@/api/user'
import { ElMessage } from 'element-plus'
import type { UserInfo } from '@/types/response'
import { STORE_KEYS } from '@/const'

export default defineStore(STORE_KEYS.USER_STORE, {
  state: () => ({
    accessToken: sessionCache.get<string>(STORE_KEYS.ACCESS_TOKEN) || '',
    refreshToken: localCache.get<string>(STORE_KEYS.REFRESH_TOKEN) || '',
    username: localCache.get<string>(STORE_KEYS.USERNAME) || '',
    userInfo: localCache.get<UserInfo>(STORE_KEYS.USERINFO) || null,
    lastUpdateTime: localCache.get<number>(STORE_KEYS.USER_LAST_UPDATE_TIME) || 0,
  }),

  getters: {
    isAuthenticated: (state) => !!state.accessToken,
    isAdmin: (state) => state.userInfo?.roles?.includes('admin'),
    isExpired: (state) => Date.now() - state.lastUpdateTime > 1000 * 60 * 30,
    roles: (state) => state.userInfo?.roles || [],
  },

  actions: {
    async login(credentials: { username: string; password: string }): Promise<void> {
      const { accessToken, refreshToken } = (await userApi.login(credentials)).data
      this.accessToken = accessToken
      this.refreshToken = refreshToken
      this.username = credentials.username

      sessionCache.set(STORE_KEYS.ACCESS_TOKEN, accessToken)
      localCache.set(STORE_KEYS.REFRESH_TOKEN, refreshToken)
      localCache.set(STORE_KEYS.USERNAME, credentials.username)
    },

    async getUserInfo() {
      if (!this.accessToken) return

      const userinfo = (await userApi.getUserInfo({ username: this.username })).data
      this.userInfo = userinfo
      localCache.set(STORE_KEYS.USERINFO, userinfo)
      localCache.set(STORE_KEYS.USER_LAST_UPDATE_TIME, Date.now())
      return userinfo
    },

    async getAccessToken() {
      const { accessToken } = (await userApi.refreshToken(this.refreshToken)).data
      this.accessToken = accessToken
      sessionCache.set(STORE_KEYS.ACCESS_TOKEN, accessToken)
      return accessToken
    },

    async logout() {
      try {
        if (this.username) {
          await userApi.logout(this.username)
        }
      } finally {
        this.clearAuth()
        console.debug('logout')
      }
    },

    clearAuth() {
      this.accessToken = ''
      this.refreshToken = ''

      sessionCache.remove(STORE_KEYS.ACCESS_TOKEN)
      localCache.remove(STORE_KEYS.REFRESH_TOKEN)
    },
  },
})
