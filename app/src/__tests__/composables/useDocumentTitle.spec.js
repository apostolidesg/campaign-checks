import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'
import { useDocumentTitle } from '../../composables/useDocumentTitle.js'

afterEach(() => vi.unstubAllGlobals())

describe('useDocumentTitle', () => {
  it('names the open page first, then the tool, and follows it', async () => {
    const page = { title: '' }
    vi.stubGlobal('document', page)
    const pageName = ref('Επισκόπηση')

    useDocumentTitle(pageName)
    expect(page.title).toBe('Επισκόπηση – Campaign Checks')

    pageName.value = 'Πίνακες'
    await nextTick()
    expect(page.title).toBe('Πίνακες – Campaign Checks')
  })

  it('does nothing where there is no document, as on the server', () => {
    vi.stubGlobal('document', undefined)
    expect(() => useDocumentTitle(ref('Πίνακες'))).not.toThrow()
  })
})
