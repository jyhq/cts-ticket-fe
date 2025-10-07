import type { RouteRecordRaw } from 'vue-router'
import Basic from '@/layouts/BasicLayout.vue'
import Protected from '@/layouts/ProtectedLayout.vue'
import { HomeFilled, Tools, Management, UserFilled } from '@element-plus/icons-vue'
import UserManagement from '@/pages/protected/UserManagement.vue'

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

  static getRouteNameMap(metaKey?: string): Record<string, string> {
    const result: Record<string, string> = {}
    const routeClass = this
    function traverse(routeClass: typeof RouteBase) {
      for (const [key, value] of Object.entries(routeClass)) {
        if (value instanceof Object) {
          if (value.isRouteBase) {
            traverse(value)
          } else {
            const routeRecord = value as RouteRecordRaw
            if (metaKey && routeRecord.meta && routeRecord.meta[metaKey]) {
              result[routeRecord.name as string] = routeRecord.meta[metaKey] as string
            } else {
              result[routeRecord.name as string] = routeRecord.name as string
            }
          }
        }
      }
    }
    traverse(routeClass)
    console.debug('route name map: ', result)
    return result
  }

  static getNames(): [string, ...string[]] {
    return Object.values(this)
      .filter((route) => route instanceof Object && 'name' in route)
      .map((route) => route.name) as [string, ...string[]]
  }
}

// class ManagementRoutes extends RouteBase {
//   static readonly user: RouteRecordRaw = {
//     path: 'user',
//     name: 'userManagement',
//     component: () => import('@/pages/protected/management/UserManagement.vue'),
//     meta: {
//       requiresAuth: true,
//       permissionControl: true,
//       cnName: '用户管理',
//     },
//   }
//   static readonly role: RouteRecordRaw = {
//     path: 'role',
//     name: 'roleManagement',
//     component: () => import('@/pages/protected/management/RoleManagement.vue'),
//     meta: {
//       requiresAuth: true,
//       permissionControl: true,
//       cnName: '角色管理',
//     },
//   }
//   static readonly management: RouteRecordRaw = {
//     path: 'permission',
//     name: 'permissionManagement',
//     component: () => import('@/pages/protected/management/PermissionManagement.vue'),
//     meta: {
//       requiresAuth: true,
//       permissionControl: true,
//       cnName: '权限管理',
//     },
//   }

//   static readonly SELF: RouteRecordRaw = {
//     path: '/management',
//     name: 'management',
//     redirect: '/management/user',
//     children: [],
//     meta: {
//       icon: Management,
//       cnName: '管理中心',
//       inTour: true,
//     },
//   }
// }

class AppRoutes extends RouteBase {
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
    component: () => import('@/pages/basic/ForbiddenView.vue'),
  }
  static readonly about: RouteRecordRaw = {
    path: '/about',
    name: 'about',
    component: () => import('@/pages/basic/AboutView.vue'),
  }
  static readonly login: RouteRecordRaw = {
    path: '/login',
    name: 'Login',
    component: () => import('@/pages/LoginView.vue'),
  }

  static readonly SELF: RouteRecordRaw = {
    path: '/',
    name: 'basic',
    component: Basic,
    children: BasicRoutes.getAll(),
  }
}

class ProtectedRoutes extends RouteBase {
  static readonly setting: RouteRecordRaw = {
    path: '/ticketManagement',
    name: 'ticketManagement',
    component: () => import('@/pages/protected/TicketMangement.vue'),
    meta: {
      requiresAuth: true,
      permissionControl: false,
      icon: HomeFilled,
      cnName: '工单管理',
    },
  }
  static readonly home: RouteRecordRaw = {
    path: '/userManagement',
    name: 'userManagement',
    component: UserManagement,
    meta: {
      requiresAuth: true,
      permissionControl: false,
      icon: UserFilled,
      cnName: '用户管理',
    },
  }
  // static readonly management = ManagementRoutes

  static readonly SELF: RouteRecordRaw = {
    path: '/',
    name: 'protected',
    redirect: '/ticketManagement',
    component: Protected,
    children: [],
  }
}

export default { AppRoutes, BasicRoutes, ProtectedRoutes }
