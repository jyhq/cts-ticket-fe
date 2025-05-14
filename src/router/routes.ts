import type { RouteRecordRaw } from 'vue-router'
import Home from '@/pages/HomeView.vue'

class RouteBase {
  static getRouteByName(name: string): RouteRecordRaw {
    return Object.values(this).find((route) => route instanceof Object && route.name === name)
  }

  static getAll(): RouteRecordRaw[] {
    return Object.values(this).filter((route) => route instanceof Object)
  }

  static getNames(): [string, ...string[]] {
    return Object.values(this)
      .filter((route) => route instanceof Object && 'name' in route)
      .map((route) => route.name) as [string, ...string[]]
  }
}

class BasicRoutes extends RouteBase {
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
    component: () => import('@/pages/AboutView.vue'),
  }

  static readonly login: RouteRecordRaw = {
    path: '/login',
    name: 'Login',
    component: () => import('@/pages/LoginView.vue'),
  }

  static readonly forbidden: RouteRecordRaw = {
    path: '/forbidden',
    name: 'Forbidden',
    component: () => import('@/pages/ForbiddenView.vue'),
  }

  static readonly error: RouteRecordRaw = {
    path: '/error',
    name: 'Error',
    component: () => import('@/pages/ErrorView.vue'),
  }

  static readonly notFound: RouteRecordRaw = {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/pages/NotFoundView.vue'),
  }
}

class ProtectedRoutes extends RouteBase {
  static readonly userManagement: RouteRecordRaw = {
    path: '/userManagement',
    name: 'userManagement',
    component: () => import('@/pages/UserManagementView.vue'),
    meta: {
      requiresAuth: true,
    },
  }
}

export default { BasicRoutes, ProtectedRoutes }
