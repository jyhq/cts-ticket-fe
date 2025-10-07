import { defineStore } from 'pinia'
import { localCache, sessionCache } from './cache'
import { userApi } from '@/api/user'
import type { UserInfo } from '@/types/response'
import { STORE_KEYS } from '@/const'

export default defineStore(STORE_KEYS.USER_STORE, {
  state: () => ({
    accessToken: sessionCache.get<string>(STORE_KEYS.ACCESS_TOKEN) || '',
    refreshToken: localCache.get<string>(STORE_KEYS.REFRESH_TOKEN) || '',
    email: localCache.get<string>(STORE_KEYS.USERNAME) || '',
    userInfo: localCache.get<UserInfo>(STORE_KEYS.USERINFO) || null,
    lastUpdateTime: localCache.get<number>(STORE_KEYS.USER_LAST_UPDATE_TIME) || 0,
  }),

  getters: {
    isAuthenticated: (state) => !!state.accessToken,
    isAdmin: (state) => state.userInfo?.role === 'admin',
    isExpired: (state) => Date.now() - state.lastUpdateTime > 1000 * 60 * 30,
  },

  actions: {
    async login(credentials: { email: string; password: string }): Promise<void> {
      const { token } = (await userApi.login(credentials)).data
      this.accessToken = token
      this.refreshToken = ''
      this.email = credentials.email

      sessionCache.set(STORE_KEYS.ACCESS_TOKEN, token)
      // localCache.set(STORE_KEYS.REFRESH_TOKEN, refreshToken)
      localCache.set(STORE_KEYS.USERNAME, credentials.email)
    },

    async getUserInfo() {
      if (!this.accessToken) return

      const userinfo = (await userApi.getUserInfo({ email: this.email })).data
      this.userInfo = userinfo
      localCache.set(STORE_KEYS.USERINFO, userinfo)
      localCache.set(STORE_KEYS.USER_LAST_UPDATE_TIME, Date.now())
      return userinfo
    },

    async getAccessToken() {
      // const { accessToken } = (await userApi.refreshToken({ refreshToken: this.refreshToken })).data
      // this.accessToken = accessToken
      // sessionCache.set(STORE_KEYS.ACCESS_TOKEN, accessToken)
      // return accessToken
      throw new Error('not implemented')
    },

    async logout() {
      try {
        if (this.email) {
          // await userApi.logout({ email: this.email })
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
