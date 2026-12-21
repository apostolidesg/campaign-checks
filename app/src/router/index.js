import { nextTick } from 'vue'
import { createRouter, START_LOCATION } from 'vue-router'
import { PAGE } from '../constants/routes.js'
import { notFoundPatterns, siteAddresses } from '../util/addresses.js'
import { pageHead } from '../util/pageHead.js'

const PAGE_COMPONENT = {
  [PAGE.LANDING]: () => import('../pages/LandingPage.vue'),
  [PAGE.TOOL]: () => import('../pages/ToolPage.vue'),
  [PAGE.PRIVACY]: () => import('../pages/PrivacyPage.vue'),
  [PAGE.NOT_FOUND]: () => import('../pages/NotFoundPage.vue'),
}

const routes = [...siteAddresses(), ...notFoundPatterns()].map(({ page, language, path }) => ({
  path,
  name: `${page}-${language}`,
  component: PAGE_COMPONENT[page],
  meta: { page, language },
}))

export function createAppRouter(history, page) {
  const router = createRouter({ history, routes })

  router.afterEach((to, from, failure) => {
    const isFirstPage = from === START_LOCATION
    const isSamePage = !isFirstPage && to.name === from.name
    if (failure || isSamePage) return

    page.setHead(pageHead(to.meta.page, to.meta.language))
    if (!isFirstPage) nextTick(() => page.focusMainHeading())
  })

  router.onError((error, to, from) => {
    if (from !== START_LOCATION) page.openAfresh(to.fullPath)
  })

  return router
}
