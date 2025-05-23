import { defineStore } from 'pinia'
import { localCache } from './cache'
import { STORE_KEYS } from '@/const'

export default defineStore(STORE_KEYS.PAGE_STORE, {
  state: () => ({
    sideOpen: localCache.get<boolean>(STORE_KEYS.PAGE_SIDE_OPEN) || false,
  }),

  actions: {
    exchangeSide() {
      console.debug('exchangeSide', this.sideOpen)
      this.sideOpen = !this.sideOpen
      localCache.set(STORE_KEYS.PAGE_SIDE_OPEN, this.sideOpen)
    },

    reset() {
      this.$reset()
    },
  },
})
