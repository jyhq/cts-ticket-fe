import routes from './routes'
import { useRoleStore } from '@/stores'
import type { App } from 'vue'
import { createRouter, createWebHistory, type Router } from 'vue-router'

class UseRouter {
  static instance: UseRouter
  router: Router

  constructor() {
    const BasicRoutes = routes.BasicRoutes
    this.router = createRouter({
      history: createWebHistory(import.meta.env.BASE_URL),
      routes: [...useRoleStore().addRoutes, ...BasicRoutes.getAll()],
    })
    console.debug('router init: ', this.router.getRoutes())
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
