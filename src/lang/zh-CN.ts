import { ProtectedRoutes } from '@/router'

// src/lang/zh-CN.ts
export default {
  el: {}, // Element Plus 内置中文
  message: {
    login: {
      username: '用户名',
      password: '密码',
      submit: '提交',
      nameRequired: '请输入您的用户名',
      passwdRequired: '请输入您的密码',
      nameRule: '用户名应符合以下规则：',
      passwdRule: '密码应符合以下规则：',
    },
    logout: {
      title: '退出登录',
      confirm: '确定要退出登录吗？',
      cancel: '取消退出',
    },
    routes: {
      ...ProtectedRoutes.getRouteNameMap('cnName'),
    },
  },
}
