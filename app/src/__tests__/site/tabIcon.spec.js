import { describe, expect, it } from 'vitest'
import { readPublicFile, readRepoFile } from '../helpers/siteFiles.js'

function coloursOf(text) {
  return [...text.matchAll(/#[0-9a-f]{6}\b/gi)].map(([colour]) => colour.toLowerCase())
}

describe('the icon of the tab', () => {
  it('is the three bars of the tool on the accent colour', () => {
    const icon = readPublicFile('favicon.svg')
    const declared = readRepoFile('app/src/assets/css/colours.css')
    const accent = declared.match(/--accent:\s*(#[0-9a-f]{6});/i)[1]

    expect(icon.match(/<rect /g)).toHaveLength(4)
    expect(coloursOf(icon)[0]).toBe(accent)
    for (const colour of coloursOf(icon)) expect(coloursOf(declared), colour).toContain(colour)
  })

  it('is the one the page shell asks for', () => {
    expect(readRepoFile('app/index.html')).toContain('<link rel="icon" type="image/svg+xml" href="/favicon.svg" />')
  })
})
