import './assets/styles/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { createGuard, setupRouter } from './router'
import ElementPlus from 'element-plus'
import { setupStore } from './stores'
import 'virtual:svg-icons-register'
import { setupI18n } from './lang'

const app = createApp(App)

setupStore(app)
setupRouter(app)
createGuard()
setupI18n(app)

app.use(ElementPlus)
app.mount('#app')

console.log('vite env: ', import.meta.env)
// debugger
