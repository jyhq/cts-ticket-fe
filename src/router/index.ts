import routes from './routes'
import routers from './router.core'
import createGuard from './guard'

const BasicRoutes = routes.BasicRoutes
const ProtectedRoutes = routes.ProtectedRoutes

const getRouter = routers.getRouter
const setupRouter = routers.setupRouter

export { setupRouter, getRouter, BasicRoutes, ProtectedRoutes, createGuard }
