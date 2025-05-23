import { defineStore } from 'pinia'
import { localCache } from './cache'
import { STORE_KEYS } from '@/const'
import { ProtectedRoutes } from '@/router'

export default defineStore(STORE_KEYS.PAGE_STORE, {
  state: () => ({
    sideOpen: localCache.get<boolean>(STORE_KEYS.PAGE_SIDE_OPEN) || false,
    sideActive: localCache.get<string>(STORE_KEYS.PAGE_SIDE_ACTIVE) || ProtectedRoutes.home.path,
  }),

  actions: {
    exchangeSide() {
      console.debug('exchangeSide', this.sideOpen)
      this.sideOpen = !this.sideOpen
      localCache.set(STORE_KEYS.PAGE_SIDE_OPEN, this.sideOpen)
    },

    setSideActive(index: string) {
      console.debug('changeActive', index)
      this.sideActive = index
      localCache.set(STORE_KEYS.PAGE_SIDE_ACTIVE, this.sideActive)
    },

    reset() {
      this.$reset()
    },
  },
})
