import { useUserStore } from '@/stores'
import { type NavigationGuardNext, type RouteLocationNormalized, type Router } from 'vue-router'
import routes from './routes'
import routers from './router.core'

export default function () {
  const AppRoutes = routes.AppRoutes
  const BasicRoutes = routes.BasicRoutes
  const ProtectedRoutes = routes.ProtectedRoutes
  const router = routers.getRouter()
  const userStore = useUserStore()

  router.beforeEach(
    async (
      to: RouteLocationNormalized,
      from: RouteLocationNormalized,
      next: NavigationGuardNext,
    ) => {
      if (to.meta.requiresAuth && !userStore.isAuthenticated) {
        return next({
          name: AppRoutes.login.name,
          query: { redirect: to.fullPath },
        })
      } else if (to.name === AppRoutes.login.name && userStore.isAuthenticated) {
        return next(ProtectedRoutes.user.home)
      }
      next()
    },
  )

  router.afterEach((to: RouteLocationNormalized) => {})
}
