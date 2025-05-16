import type { RouteRecordRaw } from 'vue-router'
import UserHome from '@/pages/user/UserHome.vue'
import Basic from '@/layouts/BasicLayout.vue'
import Protected from '@/layouts/ProtectedLayout.vue'

class RouteBase {
  static readonly isRouteBase = true
  static readonly SELF: RouteRecordRaw

  static getAll(): RouteRecordRaw[] {
    return Object.entries(this)
      .filter(([key]) => key !== 'SELF')
      .flatMap(([, value]) =>
        value instanceof RouteBase && 'SELF' in value
          ? [value.SELF as RouteRecordRaw]
          : value instanceof Object
            ? [value as RouteRecordRaw]
            : [],
      )
  }
  static getRouteByName(names: string[]): void {
    this.SELF.children = []
    for (const [key, value] of Object.entries(this)) {
      if (value instanceof Object) {
        if (value.isRouteBase) {
          this.SELF.children?.push(value.SELF)
          value.getRouteByName(names)
        } else if (
          key !== 'SELF' &&
          (!value.meta?.permissionControl || names.includes(value.name))
        ) {
          this.SELF.children?.push(value as RouteRecordRaw)
        }
      }
    }
  }
  static getNames(): [string, ...string[]] {
    return Object.values(this)
      .filter((route) => route instanceof Object && 'name' in route)
      .map((route) => route.name) as [string, ...string[]]
  }
}

class UserRoutes extends RouteBase {
  static readonly home: RouteRecordRaw = {
    path: 'home',
    name: 'userHome',
    component: UserHome,
    meta: {
      requiresAuth: true,
      permissionControl: false,
    },
  }
  static readonly management: RouteRecordRaw = {
    path: 'management',
    name: 'userManagement',
    component: () => import('@/pages/user/UserManagement.vue'),
    meta: {
      requiresAuth: true,
      permissionControl: true,
    },
  }

  static readonly SELF: RouteRecordRaw = {
    path: 'user',
    name: 'user',
    redirect: '/user/home',
    children: [],
  }
}

class AppRoutes extends RouteBase {
  static readonly login: RouteRecordRaw = {
    path: '/login',
    name: 'Login',
    component: () => import('@/pages/LoginView.vue'),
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

  static readonly SELF: RouteRecordRaw = {
    path: '/',
    name: 'app',
    children: AppRoutes.getAll(),
  }
}

class BasicRoutes extends RouteBase {
  static readonly forbidden: RouteRecordRaw = {
    path: '/forbidden',
    name: 'forbidden',
    component: () => import('@/pages/ForbiddenView.vue'),
  }
  static readonly about: RouteRecordRaw = {
    path: '/about',
    name: 'about',
    component: () => import('@/pages/AboutView.vue'),
  }

  static readonly SELF: RouteRecordRaw = {
    path: '/',
    name: 'basic',
    component: Basic,
    children: BasicRoutes.getAll(),
  }
}

class ProtectedRoutes extends RouteBase {
  static readonly user = UserRoutes

  static readonly SELF: RouteRecordRaw = {
    path: '/',
    name: 'protected',
    redirect: '/user/home',
    component: Protected,
    children: [],
  }
}

export default { AppRoutes, BasicRoutes, ProtectedRoutes }
