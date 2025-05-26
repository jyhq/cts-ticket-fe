import { ProtectedRoutes } from '@/router'

// src/lang/zh-CN.ts
export default {
  el: {}, // Element Plus 内置中文
  message: {
    login: {
      username: '用户名',
      password: '密码',
      submit: '提交',
    },
    routes: {
      ...ProtectedRoutes.getRouteNameMap('cnName'),
    },
  },
}
