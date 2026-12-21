import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import ExampleTable from '../../components/ExampleTable.vue'
import { exampleRows } from '../../model/exampleRows.js'

const render = (language = 'el') =>
  renderToString(createSSRApp({ render: () => h(ExampleTable, { rows: exampleRows(language), caption: 'Παράδειγμα με φανταστικές καμπάνιες.' }) }))

describe('the example table', () => {
  it('is a real table with column and row headers, named by its caption', async () => {
    const page = await render()

    expect(page.match(/<th scope="col"/g)).toHaveLength(7)
    expect(page.match(/<th scope="row"/g)).toHaveLength(4)
    expect(page).toMatch(/<table class="example-table" lang="en" aria-labelledby="example-caption"/)
    expect(page).toMatch(/<figcaption id="example-caption" class="example-caption"[^>]*>Παράδειγμα με φανταστικές καμπάνιες.<\/figcaption>/)
  })

  it('lets the keyboard reach and scroll it when it does not fit', async () => {
    const page = await render()

    expect(page).toMatch(/<div class="example-scroll" role="region" aria-labelledby="example-caption" tabindex="0"/)
  })

  it('marks Greek names as Greek inside the English table', async () => {
    expect(await render('el')).toMatch(/<th scope="row" lang="el"[^>]*>YouTube · Άνοιξη<\/th>/)
    expect(await render('en')).toMatch(/<th scope="row" lang="en"[^>]*>YouTube · Spring<\/th>/)
  })

  it('shows TRUE and FALSE as a word and a mark, never colour alone', async () => {
    const page = await render()
    const trues = page.match(/<td class="example-check example-check--yes"[\s\S]*?<\/td>/g)
    const falses = page.match(/<td class="example-check example-check--no"[\s\S]*?<\/td>/g)

    expect(trues).toHaveLength(3)
    expect(falses).toHaveLength(1)
    for (const cell of trues) expect(cell).toMatch(/<svg class="check-mark"[\s\S]*<\/svg> TRUE/)
    expect(falses[0]).toMatch(/<svg class="check-mark"[\s\S]*<\/svg> FALSE/)
  })

  it('lets each cell land in turn, set by custom properties, not by written styles', async () => {
    const page = await render()

    expect(page).toContain('style="--row:0;--cell:0;"')
    expect(page).toContain('style="--row:3;--cell:5;"')
  })
})
