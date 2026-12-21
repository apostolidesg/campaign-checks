import { describe, expect, it } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import PageMessages from '../../components/PageMessages.vue'

const render = (props) => renderToString(createSSRApp(PageMessages, props))

describe('the page messages', () => {
  it('shows a rejected file as an alert that stays', async () => {
    const page = await render({ rejection: 'Το «x.csv» είναι άδειο.' })

    expect(page).toMatch(/role="alert"[^>]*>.*Το «x.csv» είναι άδειο\./s)
    expect(page).not.toContain('Κλείσε')
  })

  it('shows what was loaded as a status that can be closed', async () => {
    const page = await render({ loaded: 'Φορτώθηκε το «a.csv».' })

    expect(page).toMatch(/role="status"[^>]*>.*Φορτώθηκε το «a.csv»\./s)
    expect(page).toMatch(/<button[^>]*aria-label="Κλείσε το μήνυμα"/)
  })

  it('warns on every page while the storage is full, above other messages', async () => {
    const page = await render({ isStorageFull: true, loaded: 'Φορτώθηκε το «a.csv».' })

    expect(page).toMatch(/role="alert"[^>]*>.*Η μνήμη του browser γέμισε.*Κατέβασε το Excel/s)
    expect(page).toContain('Φορτώθηκε το «a.csv».')
  })

  it('shows nothing when there is nothing to say', async () => {
    expect(await render({})).toBe('<!---->')
  })
})
