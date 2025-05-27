// src/lang/index.ts
import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import zh from './locales/zh.json'
import enLocale from 'element-plus/es/locale/lang/en'
import zhLocale from 'element-plus/es/locale/lang/zh-cn'
import type { App } from 'vue'
import { LANG } from '@/const/langConst'
import { ProtectedRoutes } from '@/router'

const enRoutes = {
  routes: {
    ...ProtectedRoutes.getRouteNameMap(),
  },
}
const zhRoutes = {
  routes: {
    ...ProtectedRoutes.getRouteNameMap('cnName'),
  },
}

const elementPlusLocales = {
  [LANG.enUS]: enLocale,
  [LANG.zhCN]: zhLocale,
}

const setupI18n = (app: App<Element>) => {
  const messages = {
    [LANG.enUS]: { ...en, ...enRoutes, el: enLocale.el },
    [LANG.zhCN]: { ...zh, ...zhRoutes, el: zhLocale.el },
  }

  const i18n = createI18n({
    legacy: false,
    locale: LANG.zhCN,
    fallbackLocale: LANG.enUS,
    messages,
  })
  app.use(i18n)
  console.debug('i18n: init')
}

export { elementPlusLocales, setupI18n }
