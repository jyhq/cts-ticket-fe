import { Routes } from '@/settings/routes'
import { useAuthStore } from '@/stores/userInfo'
import {
  createRouter,
  createWebHistory,
  type NavigationGuardNext,
  type RouteLocationNormalized,
} from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: Routes.baseRoutes,
})

router.beforeEach(
  async (to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => {
    const authStore = useAuthStore()

    if (to.meta.requiresAuth) {
      if (!authStore.isAuthenticated) {
        return next({
          name: Routes.login.name,
          query: { redirect: to.fullPath },
        })
      }

      if (to.meta.requiresAdmin && !authStore.isAdmin) {
        return next(Routes.home)
      }

      return next()
    }
    next()
  },
)

router.afterEach((to: RouteLocationNormalized) => {})

export default router
