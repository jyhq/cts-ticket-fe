import routes from './routes'
import { useRoleStore } from '@/stores'
import type { App } from 'vue'
import { createRouter, createWebHistory, type Router } from 'vue-router'

class UseRouter {
  static instance: UseRouter
  router: Router

  constructor() {
    useRoleStore().refreshProtectedRoutes()
    const allRoutes = [routes.ProtectedRoutes.SELF, routes.BasicRoutes.SELF, routes.AppRoutes.SELF]
    console.debug('router init: ', allRoutes)
    this.router = createRouter({
      history: createWebHistory(import.meta.env.BASE_URL),
      routes: allRoutes,
    })
  }

  static getRouter(): Router {
    if (!UseRouter.instance) {
      UseRouter.instance = new UseRouter()
    }
    return UseRouter.instance.router
  }
}

function setupRouter(app: App<Element>) {
  app.use(UseRouter.getRouter())
}

const getRouter = UseRouter.getRouter
export default { setupRouter, getRouter }
