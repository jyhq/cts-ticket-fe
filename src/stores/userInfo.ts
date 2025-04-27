import { defineStore } from 'pinia'
import { login, refreshToken } from '@/api/auth'
import router from '@/router'
import { sessionCache } from './cache'
import { ROUTE_PATH } from '@/const'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: sessionCache.get('accessToken') || '',
    refreshToken: sessionCache.get('refreshToken') || '',
  }),

  actions: {
    async login(credentials: { username: string; password: string }) {
      try {
        const { accessToken, refreshToken } = (await login(credentials)).data

        this.accessToken = accessToken
        this.refreshToken = refreshToken

        sessionCache.set('accessToken', accessToken)
        sessionCache.set('refreshToken', refreshToken)

        router.push(ROUTE_PATH.HOME)
      } catch (error) {
        throw error
      }
    },

    async refreshToken() {
      try {
        const { accessToken } = (await refreshToken(this.refreshToken)).data

        this.accessToken = accessToken
        sessionCache.set('accessToken', accessToken)

        return { accessToken }
      } catch (error) {
        this.logout()
        throw error
      }
    },

    logout() {
      this.accessToken = ''
      this.refreshToken = ''
      sessionCache.remove('accessToken')
      sessionCache.remove('refreshToken')
      router.push(ROUTE_PATH.LOGIN)
    },
  },
})
