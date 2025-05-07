import { defineStore } from 'pinia'
import router from '@/router'
import { sessionCache } from './cache'
import { userApi } from '@/api/user'
import { ROUTES } from '@/settings'
import { ElMessage } from 'element-plus'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: sessionCache.get('accessToken') || '',
    refreshToken: sessionCache.get('refreshToken') || '',
  }),

  actions: {
    async login(credentials: { username: string; password: string }) {
      try {
        const { accessToken, refreshToken } = (await userApi.login(credentials)).data

        this.accessToken = accessToken
        this.refreshToken = refreshToken

        sessionCache.set('accessToken', accessToken)
        sessionCache.set('refreshToken', refreshToken)

        router.push(ROUTES.HOME.path)
      } catch (error) {
        ElMessage.error('login failed')
      }
    },

    async refreshToken() {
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

    logout() {
      this.accessToken = ''
      this.refreshToken = ''
      sessionCache.remove('accessToken')
      sessionCache.remove('refreshToken')
      router.push(ROUTES.LOGIN.path)
    },
  },
})
