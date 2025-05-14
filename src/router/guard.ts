import { useUserStore } from '@/stores'
import { type NavigationGuardNext, type RouteLocationNormalized, type Router } from 'vue-router'
import { BasicRoutes, getRouter } from '.'

export default function () {
  const router = getRouter()
  const userStore = useUserStore()

  router.beforeEach(
    async (
      to: RouteLocationNormalized,
      from: RouteLocationNormalized,
      next: NavigationGuardNext,
    ) => {
      if (to.meta.requiresAuth && !userStore.isAuthenticated) {
        return next({
          name: BasicRoutes.login.name,
          query: { redirect: to.fullPath },
        })
      } else if (to.name === BasicRoutes.login.name && userStore.isAuthenticated) {
        return next(BasicRoutes.home)
      }
      next()
    },
  )

  router.afterEach((to: RouteLocationNormalized) => {})
}
