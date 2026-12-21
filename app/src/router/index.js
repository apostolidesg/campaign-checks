import { createRouter } from 'vue-router'
import { ANY_OTHER_PATH, PATH, ROUTE } from '../constants/routes.js'

const routes = [
  { path: PATH.LANDING, name: ROUTE.LANDING, component: () => import('../pages/LandingPage.vue') },
  { path: PATH.TOOL, name: ROUTE.TOOL, component: () => import('../pages/ToolPage.vue') },
  { path: PATH.PRIVACY, name: ROUTE.PRIVACY, component: () => import('../pages/PrivacyPage.vue') },
  { path: ANY_OTHER_PATH, name: ROUTE.NOT_FOUND, component: () => import('../pages/NotFoundPage.vue') },
]

export function createAppRouter(history) {
  return createRouter({ history, routes })
}
