import type { CSS_VARS } from '@/const'

type CssVarKey = (typeof CSS_VARS)[keyof typeof CSS_VARS]

function setCssVar(varName: CssVarKey, value: string) {
  document.documentElement.style.setProperty(varName, value)
}

export { setCssVar }
