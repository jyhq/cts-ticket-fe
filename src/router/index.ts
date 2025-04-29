import { ROUTES } from '@/settings'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: ROUTES.ALL_ROUTES,
})

export default router
