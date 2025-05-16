import routes from './routes'
import routers from './router.core'
import createGuard from './guard'

const AppRoutes = routes.AppRoutes
const BasicRoutes = routes.BasicRoutes
const ProtectedRoutes = routes.ProtectedRoutes

const getRouter = routers.getRouter
const setupRouter = routers.setupRouter

export { AppRoutes, BasicRoutes, ProtectedRoutes, setupRouter, getRouter, createGuard }
