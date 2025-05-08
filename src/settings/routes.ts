import type { RouteRecordRaw } from 'vue-router'
import Home from '@/views/HomeView.vue'

class Routes {
  static readonly home: RouteRecordRaw = {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      requiresAuth: true,
    },
  }

  static readonly about: RouteRecordRaw = {
    path: '/about',
    name: 'About',
    component: () => import('@/views/AboutView.vue'),
  }

  static readonly login: RouteRecordRaw = {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue'),
  }

  static readonly forbidden: RouteRecordRaw = {
    path: '/forbidden',
    name: 'Forbidden',
    component: () => import('@/views/ForbiddenView.vue'),
  }

  static readonly notFound: RouteRecordRaw = {
    path: '/:pathMatch(.*)*',

    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue'),
  }

  static readonly error: RouteRecordRaw = {
    path: '/error',
    name: 'Error',
    component: () => import('@/views/ErrorView.vue'),
  }

  static readonly userManagement: RouteRecordRaw = {
    path: '/userManagement',
    name: 'userManagement',
    component: () => import('@/views/UserManagementView.vue'),
    meta: {
      requiresAuth: true,
    },
  }

  static readonly baseRoutes: RouteRecordRaw[] = [
    this.home,
    this.about,
    this.login,
    this.forbidden,
    this.error,
    this.notFound,
  ]

  static readonly protectedRoutes: RouteRecordRaw[] = [this.userManagement]

  static readonly protectedRouteNames = this.protectedRoutes.map(
    (route) => route.name as string,
  ) as [string, ...string[]]
}

export { Routes }
