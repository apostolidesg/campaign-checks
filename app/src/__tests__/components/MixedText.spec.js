import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import MixedText from '../../components/MixedText.vue'

const render = (parts) => renderToString(createSSRApp({ render: () => h('p', h(MixedText, { parts })) }))
const withoutMarkers = (html) => html.replace(/<!--[^>]*-->/g, '')

describe('text with words of another language', () => {
  it('marks the English words as English', async () => {
    const page = await render(['Για ', { en: 'reports' }, ' του ', { en: 'Google Ads' }, '.'])

    expect(withoutMarkers(page)).toBe('<p>Για <span lang="en">reports</span> του <span lang="en">Google Ads</span>.</p>')
  })

  it('takes plain text as it is', async () => {
    expect(withoutMarkers(await render('Load your report.'))).toBe('<p>Load your report.</p>')
  })
})
