import { ProtectedRoutes } from '@/router'

// src/lang/en-US.ts
export default {
  el: {}, // Element Plus 内置英文（无需手动写）
  message: {
    login: {
      username: 'username',
      password: 'password',
      submit: 'Submit',
      nameRequired: 'Please enter your username',
      passwdRequired: 'Please enter your password',
      nameRule: 'username should comply with the rules:',
      passwdRule: 'password should comply with the rules:',
    },
    logout: {
      title: 'logout',
      confirm: 'Are you sure you want to log out?',
      cancel: 'logout canceled',
    },
    routes: {
      ...ProtectedRoutes.getRouteNameMap(),
    },
  },
}
