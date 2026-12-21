import '@fontsource-variable/sofia-sans/wght.css'
import '@fontsource-variable/sofia-sans-semi-condensed/wght.css'
import './assets/css/main.css'
import { createApp } from 'vue'
import { createWebHistory } from 'vue-router'
import App from './App.vue'
import { createAppRouter } from './router/index.js'

createApp(App).use(createAppRouter(createWebHistory(import.meta.env.BASE_URL))).mount('#app')
