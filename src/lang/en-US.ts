import { ProtectedRoutes } from '@/router'

// src/lang/en-US.ts
export default {
  el: {}, // Element Plus 内置英文（无需手动写）
  message: {
    login: {
      username: 'username',
      password: 'password',
      submit: 'Submit',
    },
    routes: {
      ...ProtectedRoutes.getRouteNameMap(),
    },
  },
}
