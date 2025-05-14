import { BasicRoutes, ProtectedRoutes } from '@/settings/routes'
import { useUserStore, useRoleStore } from '@/stores'
import { type NavigationGuardNext, type RouteLocationNormalized, type Router } from 'vue-router'
import { getRouter } from '.'

export default function () {
  const router = getRouter()
  const userStore = useUserStore()
  const roleStore = useRoleStore()
  router.beforeEach(
    async (
      to: RouteLocationNormalized,
      from: RouteLocationNormalized,
      next: NavigationGuardNext,
    ) => {
      console.log('t3')
      if (to.meta.requiresAuth) {
        console.log('t2')
        if (!userStore.isAuthenticated) {
          return next({
            name: BasicRoutes.login.name,
            query: { redirect: to.fullPath },
          })
        }
        return next()
      }
      next()
    },
  )

  router.beforeEach(
    async (
      to: RouteLocationNormalized,
      from: RouteLocationNormalized,
      next: NavigationGuardNext,
    ) => {
      if (userStore.isExpired) await userStore.getUserInfo()
      let permissions: string[]
      if (roleStore.isExpired) {
        // if (true) {
        permissions = await roleStore.generateRoutes(userStore.roles)
      } else {
        permissions = roleStore.permissions
      }
      const addRoutes = BasicRoutes.getAll()
      permissions.forEach((permission) => {
        addRoutes.push(ProtectedRoutes.getRouteByName(permission))
      })
      // router.clearRoutes()
      // addRoutes.forEach((route) => {
      //   router.addRoute(route)
      // })
      console.debug('router', router.getRoutes())
      // return next({ ...to, replace: true })
      next()
    },
  )

  router.afterEach((to: RouteLocationNormalized) => {})
}
