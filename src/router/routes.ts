import type { RouteRecordRaw } from 'vue-router'
import Home from '@/views/HomeView.vue'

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

  static readonly error: RouteRecordRaw = {
    path: '/error',
    name: 'Error',
    component: () => import('@/views/ErrorView.vue'),
  }

  static readonly notFound: RouteRecordRaw = {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue'),
  }
}

class ProtectedRoutes extends RouteBase {
  static readonly userManagement: RouteRecordRaw = {
    path: '/userManagement',
    name: 'userManagement',
    component: () => import('@/views/UserManagementView.vue'),
    meta: {
      requiresAuth: true,
    },
  }
}

export default { BasicRoutes, ProtectedRoutes }
