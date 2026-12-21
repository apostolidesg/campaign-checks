import { createSSRApp, h } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { renderToString } from 'vue/server-renderer'
import { createAppRouter } from '../../router/index.js'
import { createMemoryPage } from './memoryPage.js'

export async function renderWithRouter(component, { props = {}, slots, address } = {}) {
  const router = createAppRouter(createMemoryHistory(), createMemoryPage())
  const app = createSSRApp({ render: () => h(component, props, slots) }).use(router)
  if (address !== undefined) {
    await router.push(address)
    await router.isReady()
  }
  return renderToString(app)
}
