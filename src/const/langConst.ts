const LANG = {
  enUS: 'en-US',
  zhCN: 'zh-CN',
} as const

type LangType = (typeof LANG)[keyof typeof LANG]

export { LANG }
export type { LangType }
