import { BasicRoutes, ProtectedRoutes } from '@/settings/routes'
import { useStore } from '@/stores'
import type { App } from 'vue'
import { createRouter, createWebHistory, type Router } from 'vue-router'

// const permissionStore = useStore().permissionStore

// const router = createRouter({
//   history: createWebHistory(import.meta.env.BASE_URL),
//   routes: [...BasicRoutes.getAll(), ...permissionStore.addRoutes],
// })

// function setupRouter(app: App<Element>) {
//   app.use(router)
// }

class UseRouter {
  static instance: UseRouter
  router: Router

  constructor() {
    const permissionStore = useStore().permissionStore
    this.router = createRouter({
      history: createWebHistory(import.meta.env.BASE_URL),
      routes: [...permissionStore.addRoutes, ...BasicRoutes.getAll()],
      // routes: [...ProtectedRoutes.getAll(), ...BasicRoutes.getAll()],
    })
    console.debug('router1', this.router.getRoutes())
    console.debug(
      't4',
      permissionStore.addRoutes,
      typeof permissionStore.addRoutes[0],
      permissionStore.addRoutes[0],
    )
    console.debug(
      't5',
      ProtectedRoutes.getAll(),
      typeof ProtectedRoutes.getAll()[0],
      ProtectedRoutes.getAll()[0],
    )
    console.debug('t6', ProtectedRoutes.getAll()[0] === permissionStore.addRoutes[0])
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
