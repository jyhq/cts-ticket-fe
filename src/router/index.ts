import { BasicRoutes, ProtectedRoutes } from '@/settings/routes'
import { useRoleStore } from '@/stores'
import type { App } from 'vue'
import { createRouter, createWebHistory, type Router } from 'vue-router'

// const useRoleStore = useStore().useRoleStore

// const router = createRouter({
//   history: createWebHistory(import.meta.env.BASE_URL),
//   routes: [...BasicRoutes.getAll(), ...useRoleStore.addRoutes],
// })

// function setupRouter(app: App<Element>) {
//   app.use(router)
// }

class UseRouter {
  static instance: UseRouter
  router: Router

  constructor() {
    this.router = createRouter({
      history: createWebHistory(import.meta.env.BASE_URL),
      routes: [...useRoleStore().addRoutes, ...BasicRoutes.getAll()],
      // routes: [...ProtectedRoutes.getAll(), ...BasicRoutes.getAll()],
    })
    console.debug('router1', this.router.getRoutes())
  }

  static getInstance(): UseRouter {
    if (!UseRouter.instance) {
      console.debug('t7')
      UseRouter.instance = new UseRouter()
    }
    return UseRouter.instance
  }

  static setupRouter(app: App<Element>) {
    app.use(UseRouter.getInstance().router)
  }
}

// const router = UseRouter.getInstance().router
// const setupRouter = UseRouter.setupRouter
const useRouter = () => UseRouter.getInstance()
export { useRouter, UseRouter }
