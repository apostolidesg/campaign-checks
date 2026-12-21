import { describe, expect, it, vi } from 'vitest'
import { createMemoryHistory } from 'vue-router'
import { createAppRouter } from '../../router/index.js'
import { createMemoryPage } from '../helpers/memoryPage.js'

vi.mock('../../pages/PrivacyPage.vue', () => {
  throw new Error('Failed to fetch dynamically imported module')
})

async function siteOpenedAt(address) {
  const page = createMemoryPage()
  const router = createAppRouter(createMemoryHistory(), page)
  await router.push(address).catch(() => {})
  return { page, router }
}

describe('a page whose files are gone, as after a new publish', () => {
  it('is asked from the server afresh, at the address the visitor was going to', async () => {
    const { page, router } = await siteOpenedAt('/')

    await router.push('/aporrito/#stoixeia').catch(() => {})

    expect(page.openedAfresh).toEqual(['/aporrito/#stoixeia'])
  })

  it('leaves the tab title and the focus where they were', async () => {
    const { page, router } = await siteOpenedAt('/')

    await router.push('/aporrito/').catch(() => {})

    expect(page.heads).toHaveLength(1)
    expect(page.timesHeadingTookFocus).toBe(0)
  })

  it('is not asked again when it is the first page of the visit, so that the site cannot go round in circles', async () => {
    const { page } = await siteOpenedAt('/aporrito/')

    expect(page.openedAfresh).toEqual([])
  })

  it('does not disturb pages that load', async () => {
    const { page, router } = await siteOpenedAt('/')

    await router.push('/campaign-checks/')

    expect(page.openedAfresh).toEqual([])
  })
})
