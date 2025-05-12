import { BasicRoutes, ProtectedRoutes } from '@/settings/routes'
import { useStore } from '@/stores'
import { type NavigationGuardNext, type RouteLocationNormalized, type Router } from 'vue-router'
import { UseRouter } from '.'

function createGuard() {
  const router = UseRouter.getInstance().router
  const authStore = useStore().authStore
  const permissionStore = useStore().permissionStore
  router.beforeEach(
    async (
      to: RouteLocationNormalized,
      from: RouteLocationNormalized,
      next: NavigationGuardNext,
    ) => {
      console.log('t3')
      if (to.meta.requiresAuth) {
        console.log('t2')
        if (!authStore.isAuthenticated) {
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
      if (authStore.isExpired) await authStore.getUserInfo()
      let permissions: string[]
      if (permissionStore.isExpired) {
        // if (true) {
        permissions = await permissionStore.generateRoutes(authStore.roles)
      } else {
        permissions = permissionStore.permissions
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
