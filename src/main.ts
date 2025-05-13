import './assets/main.css'

import { createApp } from 'vue'

import App from './App.vue'
import { UseRouter } from './router'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import createGuard from './router/guard'
import { setupStore } from './stores'

const app = createApp(App)

setupStore(app)

UseRouter.setupRouter(app)
createGuard()

app.use(ElementPlus)

app.mount('#app')

console.log('vite env: ', import.meta.env)
// debugger
