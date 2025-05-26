// src/lang/index.ts
import { createI18n } from 'vue-i18n'
import en from './en-US'
import zh from './zh-CN'
import enLocale from 'element-plus/es/locale/lang/en'
import zhLocale from 'element-plus/es/locale/lang/zh-cn'
import type { App } from 'vue'
import { LANG } from '@/const/langConst'

const elementPlusLocales = {
  [LANG.enUS]: enLocale,
  [LANG.zhCN]: zhLocale,
}

const setupI18n = (app: App<Element>) => {
  const messages = {
    [LANG.enUS]: { ...en, el: enLocale.el },
    [LANG.zhCN]: { ...zh, el: zhLocale.el },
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
