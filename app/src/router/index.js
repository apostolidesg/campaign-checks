import { nextTick } from 'vue'
import { createRouter, START_LOCATION } from 'vue-router'
import { ANY_OTHER_PATH, PAGE_TITLE, PATH, ROUTE } from '../constants/routes.js'

const routes = [
  { path: PATH.LANDING, name: ROUTE.LANDING, component: () => import('../pages/LandingPage.vue') },
  { path: PATH.TOOL, name: ROUTE.TOOL, component: () => import('../pages/ToolPage.vue') },
  { path: PATH.PRIVACY, name: ROUTE.PRIVACY, component: () => import('../pages/PrivacyPage.vue') },
  { path: ANY_OTHER_PATH, name: ROUTE.NOT_FOUND, component: () => import('../pages/NotFoundPage.vue') },
]

export function createAppRouter(history, page) {
  const router = createRouter({ history, routes })

  router.afterEach((to, from, failure) => {
    const isFirstPage = from === START_LOCATION
    const isSamePage = !isFirstPage && to.name === from.name
    if (failure || isSamePage) return

    page.setTitle(PAGE_TITLE[to.name])
    if (!isFirstPage) nextTick(() => page.focusMainHeading())
  })

  return router
}
