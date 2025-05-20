import { defineStore } from 'pinia'
import { localCache } from './cache'
import { STORE_KEYS } from '@/const'
import { THEME_SETTING } from '@/settings'

export default defineStore(STORE_KEYS.THEME_PRIMARY, {
  state: () => ({
    primary: localCache.get<string>(STORE_KEYS.THEME_PRIMARY) || THEME_SETTING.BLUE,
    list: localCache.get<string[]>(STORE_KEYS.THEME_LIST) || [
      THEME_SETTING.BLUE,
      THEME_SETTING.YELLOW,
      THEME_SETTING.GREEN,
      THEME_SETTING.GREY,
    ],
  }),

  actions: {
    changePrimary(color?: string) {
      if (color) {
        this.primary = color
        localCache.set(STORE_KEYS.THEME_PRIMARY, color)
      }
      const elStyle = document.documentElement.style
      elStyle.setProperty('--el-color-primary', this.primary)
    },

    reset() {
      this.$reset()
    },
  },
})
