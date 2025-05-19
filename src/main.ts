import './assets/styles/main.css'

import { createApp } from 'vue'

import App from './App.vue'
import { createGuard, setupRouter } from './router'

import ElementPlus from 'element-plus'
// import 'element-plus/dist/index.css'
import './assets/styles/index.scss'
import { setupStore } from './stores'

const app = createApp(App)

setupStore(app)
setupRouter(app)
createGuard()

app.use(ElementPlus)
app.mount('#app')

console.log('vite env: ', import.meta.env)
// debugger
