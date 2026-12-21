import { afterEach, describe, expect, it, vi } from 'vitest'
import { useSection } from '../../composables/useSection.js'
import { SECTION } from '../../constants/sections.js'

function fakeWindow(hash) {
  const listeners = {}
  return {
    location: { hash },
    addEventListener: (name, listener) => (listeners[name] = listener),
    removeEventListener: () => {},
    fire: (name) => listeners[name](),
  }
}

afterEach(() => vi.unstubAllGlobals())

describe('useSection', () => {
  it('opens the section named in the address', () => {
    vi.stubGlobal('window', fakeWindow('#help'))
    expect(useSection(SECTION.CAMPAIGNS).section.value).toBe(SECTION.HELP)
  })

  it('opens the given section when the address names none or an unknown one', () => {
    vi.stubGlobal('window', fakeWindow('#nothing'))
    expect(useSection(SECTION.IMPORT).section.value).toBe(SECTION.IMPORT)
  })

  it('writes the section into the address and follows it back', () => {
    const page = fakeWindow('')
    vi.stubGlobal('window', page)
    const { section, go } = useSection(SECTION.CAMPAIGNS)

    go(SECTION.IMPORT)
    expect(page.location.hash).toBe('#import')

    page.location.hash = '#help'
    page.fire('hashchange')
    expect(section.value).toBe(SECTION.HELP)
  })

  it('works where there is no address, as on the server', () => {
    vi.stubGlobal('window', {})
    expect(useSection(SECTION.CAMPAIGNS).section.value).toBe(SECTION.CAMPAIGNS)
  })
})
