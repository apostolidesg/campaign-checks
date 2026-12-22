import { describe, expect, it } from 'vitest'
import { readRepoFile } from '../helpers/siteFiles.js'

function setting(name) {
  const line = readRepoFile('netlify.toml')
    .split('\n')
    .find((candidate) => candidate.trim().startsWith(`${name} =`))
  return JSON.parse(line.slice(line.indexOf('=') + 1).trim())
}

describe('publishing through Netlify', () => {
  it('builds the app folder and serves what the build leaves in dist', () => {
    expect(setting('base')).toBe('app')
    expect(setting('publish')).toBe('dist')
  })

  it('runs the tests first, so a red test stops the publish', () => {
    expect(setting('command')).toBe('npm test && npm run build')
  })

  it('builds nothing outside the production branch', () => {
    expect(setting('ignore')).toBe('test "$BRANCH" != "production"')
  })

  it('builds with the Node version the app is developed on', () => {
    expect(setting('NODE_VERSION')).toBe('24')
  })
})

describe('the quality gate before a publish', () => {
  it('runs Lighthouse before the site goes live, so that a low score stops the publish', () => {
    expect(readRepoFile('netlify.toml')).toContain('package = "@netlify/plugin-lighthouse"')
    expect(setting('fail_deploy_on_score_thresholds')).toBe('true')
  })

  it('asks for the scores the design sets', () => {
    expect(setting('accessibility')).toBe(1)
    expect(setting('best-practices')).toBe(1)
    expect(setting('seo')).toBe(1)
    expect(setting('performance')).toBe(0.9)
  })

  it('has the plugin among the packages Netlify installs for the build', () => {
    const packages = JSON.parse(readRepoFile('app/package.json'))

    expect(Object.keys(packages.devDependencies)).toContain('@netlify/plugin-lighthouse')
  })
})
