import { vi } from 'vitest'
import { createSSRApp } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { renderToString } from 'vue/server-renderer'
import App from '../../App.vue'
import { createAppRouter } from '../../router/index.js'
import { createMemoryPage } from './memoryPage.js'
import { createMemoryStorage } from './memoryStorage.js'

export async function siteAt(address) {
  vi.stubGlobal('window', { localStorage: createMemoryStorage() })
  const router = createAppRouter(createMemoryHistory(), createMemoryPage())
  const app = createSSRApp(App).use(router)
  await router.push(address)
  await router.isReady()
  return renderToString(app)
}

export function pageOf(address) {
  return createAppRouter(createMemoryHistory(), createMemoryPage()).resolve(address).meta.page
}
