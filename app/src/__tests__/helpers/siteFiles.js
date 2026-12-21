import { readFileSync } from 'node:fs'

const PUBLIC_FOLDER = new URL('../../../public/', import.meta.url)
const REPO_FOLDER = new URL('../../../../', import.meta.url)
const ANY_ENDING = '*'

function meaningfulLines(text) {
  return text.split('\n').filter((line) => line.trim() !== '' && !line.trim().startsWith('#'))
}

function matches(rulePath, path) {
  return rulePath.endsWith(ANY_ENDING) ? path.startsWith(rulePath.slice(0, -1)) : rulePath === path
}

export function readPublicFile(name) {
  return readFileSync(new URL(name, PUBLIC_FOLDER), 'utf8')
}

export function readRepoFile(name) {
  return readFileSync(new URL(name, REPO_FOLDER), 'utf8')
}

export function readHeaderRules() {
  const rules = []
  for (const line of meaningfulLines(readPublicFile('_headers'))) {
    if (!line.startsWith(' ')) {
      rules.push({ path: line.trim(), headers: {} })
      continue
    }
    const separatorAt = line.indexOf(':')
    rules.at(-1).headers[line.slice(0, separatorAt).trim()] = line.slice(separatorAt + 1).trim()
  }
  return rules
}

export function headersFor(path) {
  const matching = readHeaderRules().filter((rule) => matches(rule.path, path))
  return Object.assign({}, ...matching.map((rule) => rule.headers))
}

export function readRedirectRules() {
  return meaningfulLines(readPublicFile('_redirects')).map((line) => {
    const [from, to, status] = line.trim().split(/\s+/)
    return { from, to, status }
  })
}
