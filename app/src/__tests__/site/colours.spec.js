import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ENHANCED_TEXT_CONTRAST, MARK_CONTRAST, TEXT_CONTRAST } from '../../constants/contrast.js'
import { contrastRatio } from '../../util/contrast.js'

const SOURCE = new URL('../../', import.meta.url)
const COLOURS_FILE = 'assets/css/colours.css'
const COLOUR_LITERAL = /#[0-9a-f]{3,8}\b|rgba?\(/i

function readSource(path) {
  return readFileSync(new URL(path, SOURCE), 'utf8')
}

function colours() {
  const declared = readSource(COLOURS_FILE).matchAll(/--([\w-]+):\s*(#[0-9a-f]{3,6});/gi)
  return Object.fromEntries([...declared].map(([, name, value]) => [name, value]))
}

function ratio(text, ground) {
  const colour = colours()
  return contrastRatio(colour[text], colour[ground])
}

function styleOf(path) {
  const text = readSource(path)
  if (path.endsWith('.css')) return text
  return [...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(([, style]) => style).join('\n')
}

function filesWithStyle() {
  return ['components', 'pages', 'assets/css']
    .flatMap((folder) => readdirSync(new URL(folder, SOURCE)).map((name) => `${folder}/${name}`))
    .filter((path) => /\.(vue|css)$/.test(path) && path !== COLOURS_FILE)
}

const TEXT_ON_GROUND = [
  ['ink', 'ground'],
  ['ink', 'surface'],
  ['ink', 'well'],
  ['ink-soft', 'ground'],
  ['ink-soft', 'surface'],
  ['ink-soft', 'well'],
  ['surface', 'ink'],
  ['surface', 'ink-hover'],
  ['surface', 'accent'],
  ['surface', 'accent-hover'],
  ['surface', 'wrong'],
  ['right', 'surface'],
  ['right', 'right-soft'],
  ['wrong', 'surface'],
]

const TEXT_BELOW_ENHANCED = [
  ['accent', 'ground'],
  ['accent', 'surface'],
  ['accent', 'accent-soft'],
  ['wrong', 'wrong-soft'],
  ['amber', 'surface'],
]

const MARKS = [
  ['line-strong', 'surface'],
  ['line-strong', 'well'],
  ['line-strong', 'ground'],
  ['amber', 'track'],
  ['accent', 'track'],
]

describe('the colours of the site', () => {
  it('are one set, in one file, for the landing and the tool alike', () => {
    for (const path of filesWithStyle()) expect(styleOf(path), path).not.toMatch(COLOUR_LITERAL)
  })

  it('keep the values of the agreed landing', () => {
    expect(colours()).toMatchObject({
      ground: '#f1f4f3',
      surface: '#ffffff',
      ink: '#14231f',
      'ink-soft': '#3d4f4a',
      line: '#dde3e1',
      accent: '#075e54',
      'accent-hover': '#064b43',
      right: '#095c3b',
      wrong: '#a3262d',
    })
  })

  it('hold 7:1 for the text of the pages', () => {
    for (const [text, ground] of TEXT_ON_GROUND) {
      expect(ratio(text, ground), `${text} on ${ground}`).toBeGreaterThanOrEqual(ENHANCED_TEXT_CONTRAST)
    }
  })

  it('hold at least 4.5:1 for the coloured words of the tool', () => {
    for (const [text, ground] of TEXT_BELOW_ENHANCED) {
      expect(ratio(text, ground), `${text} on ${ground}`).toBeGreaterThanOrEqual(TEXT_CONTRAST)
    }
  })

  it('hold at least 3:1 for the edges of controls and the bars', () => {
    for (const [mark, ground] of MARKS) {
      expect(ratio(mark, ground), `${mark} on ${ground}`).toBeGreaterThanOrEqual(MARK_CONTRAST)
    }
  })
})
