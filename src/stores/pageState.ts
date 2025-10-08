import { defineStore } from 'pinia'
import { localCache } from './cache'
import { STORE_KEYS } from '@/const'
import { ProtectedRoutes } from '@/router'
import { sleep } from '@/utils/time'
import { LANG, type LangType } from '@/const/langConst'
import { ref } from 'vue'

export default defineStore(STORE_KEYS.PAGE_STORE, {
  state: () => ({
    sideTextShow: (localCache.get<boolean>(STORE_KEYS.PAGE_SIDE_TEXT_SHOW) ?? true) as boolean,
    sideOpen: localCache.get<boolean>(STORE_KEYS.PAGE_SIDE_OPEN) || false,
    sideActive: localCache.get<string>(STORE_KEYS.PAGE_SIDE_ACTIVE) || ProtectedRoutes.home.path,

    langActive: localCache.get<LangType>(STORE_KEYS.PAGE_LANG_ACTIVE) || LANG.zhCN,
    tourList: ref<unknown[]>([]),
  }),

  actions: {
    async exchangeSide() {
      console.debug('exchangeSide', this.sideOpen)
      this.sideOpen = !this.sideOpen
      localCache.set(STORE_KEYS.PAGE_SIDE_OPEN, this.sideOpen)
      if (!this.sideOpen) {
        await sleep(0.3)
      }
      this.sideTextShow = !this.sideOpen
      localCache.set(STORE_KEYS.PAGE_SIDE_TEXT_SHOW, this.sideTextShow)
    },

    setSideActive(index: string) {
      console.debug('changeActive', index)
      this.sideActive = index
      localCache.set(STORE_KEYS.PAGE_SIDE_ACTIVE, this.sideActive)
    },

    changeLang() {
      this.langActive = this.langActive === LANG.zhCN ? LANG.enUS : LANG.zhCN
      localCache.set(STORE_KEYS.PAGE_LANG_ACTIVE, this.langActive)
    },

    registerButton(ref: unknown, index: number) {
      if (this.tourList.length <= index) {
        const fillCount = index - this.tourList.length + 1
        this.tourList.push(...Array(fillCount).fill(null))
      }
      this.tourList[index] = ref
    },

    reset() {
      localCache.remove(STORE_KEYS.PAGE_SIDE_TEXT_SHOW)
      localCache.remove(STORE_KEYS.PAGE_SIDE_OPEN)
      localCache.remove(STORE_KEYS.PAGE_SIDE_ACTIVE)
      localCache.remove(STORE_KEYS.PAGE_LANG_ACTIVE)
      this.$reset()
    },
  },
})
