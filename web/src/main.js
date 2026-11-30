import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import App from './App.vue'
import router from './router'
import '@/styles/base.css'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate) // 登录态持久化到 localStorage

const app = createApp(App)

app.use(pinia)
app.use(router)

app.mount('#app')
