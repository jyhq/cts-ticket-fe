import { defineStore } from 'pinia'
import { localCache } from './cache'
import { CSS_VARS, STORE_KEYS } from '@/const'
import { THEME_SETTING } from '@/settings'
import { setCssVar } from '@/utils/html'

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
      setCssVar(CSS_VARS.EL_COLOR_PRIMARY, this.primary)
    },

    reset() {
      localCache.remove(STORE_KEYS.THEME_PRIMARY)
      localCache.remove(STORE_KEYS.THEME_LIST)
      this.$reset()
    },
  },
})
