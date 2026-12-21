import '@fontsource-variable/sofia-sans/wght.css'
import '@fontsource-variable/sofia-sans-semi-condensed/wght.css'
import './assets/css/colours.css'
import './assets/css/main.css'
import { createApp } from 'vue'
import { createWebHistory } from 'vue-router'
import App from './App.vue'
import { createAppRouter } from './router/index.js'
import { browserPage } from './util/browserPage.js'

const router = createAppRouter(createWebHistory(import.meta.env.BASE_URL), browserPage())

createApp(App).use(router).mount('#app')
