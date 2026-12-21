import { createSSRApp, h } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { renderToString } from 'vue/server-renderer'
import { createAppRouter } from '../../router/index.js'
import { createMemoryPage } from './memoryPage.js'

export function renderWithRouter(component, props = {}, slots = undefined) {
  const app = createSSRApp({ render: () => h(component, props, slots) })
  return renderToString(app.use(createAppRouter(createMemoryHistory(), createMemoryPage())))
}
