import { defineStore } from 'pinia'
import router from '@/router'
import { localCache, sessionCache } from './cache'
import { userApi } from '@/api/user'
import { ElMessage } from 'element-plus'
import type { UserInfo } from '@/types/response'
import { Routes } from '@/settings/routes'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: sessionCache.get('accessToken') || '',
    refreshToken: localCache.get('refreshToken') || '',
    username: localCache.get('username') || '',
    userInfo: (localCache.get('userInfo') || null) as UserInfo | null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.accessToken,
    isAdmin: (state) => state.userInfo?.roles?.includes('admin'),
    getUserName: (state) => state.username || '',
  },

  actions: {
    async login(credentials: { username: string; password: string }) {
      try {
        const { accessToken, refreshToken } = (await userApi.login(credentials)).data

        this.accessToken = accessToken
        this.refreshToken = refreshToken
        this.username = credentials.username

        sessionCache.set('accessToken', accessToken)
        localCache.set('refreshToken', refreshToken)
        localCache.set('username', credentials.username)

        router.push(Routes.home)
      } catch (error) {
        ElMessage.error('login failed')
      }
    },

    async getUserInfo() {
      if (!this.accessToken) return

      try {
        const userinfo = (await userApi.getUserInfo(this.getUserName)).data
        if (userinfo) {
          this.userInfo = userinfo
          localCache.set('userInfo', userinfo)
        }
      } catch (error) {
        this.logout()
        throw error
      }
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
        const username = this.getUserName
        if (username) {
          await userApi.logout(username)
        }
      } finally {
        this.clearAuth()
      }
    },

    clearAuth() {
      this.accessToken = ''
      this.refreshToken = ''
      this.userInfo = null

      sessionCache.remove('accessToken')
      localCache.remove('refreshToken')
      localCache.remove('userInfo')

      router.push(Routes.login)
    },
  },
})
