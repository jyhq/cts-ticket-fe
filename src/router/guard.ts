import { BasicRoutes, ProtectedRoutes } from '@/settings/routes'
import { useUserStore, useRoleStore } from '@/stores'
import { type NavigationGuardNext, type RouteLocationNormalized, type Router } from 'vue-router'
import { UseRouter } from '.'

function createGuard() {
  const router = UseRouter.getInstance().router
  router.beforeEach(
    async (
      to: RouteLocationNormalized,
      from: RouteLocationNormalized,
      next: NavigationGuardNext,
    ) => {
      console.log('t3')
      if (to.meta.requiresAuth) {
        console.log('t2')
        if (!useUserStore().isAuthenticated) {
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
      if (useUserStore().isExpired) await useUserStore().getUserInfo()
      let permissions: string[]
      if (useRoleStore().isExpired) {
        // if (true) {
        permissions = await useRoleStore().generateRoutes(useUserStore().roles)
      } else {
        permissions = useRoleStore().permissions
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

export default createGuard
