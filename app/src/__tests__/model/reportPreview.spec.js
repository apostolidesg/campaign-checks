import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { reportPreview } from '../../model/reportPreview.js'

const csvText = readFileSync(new URL('../fixtures/report-by-year.csv', import.meta.url), 'utf8')

describe('reportPreview', () => {
  it('shows the time column and the main columns of the first rows', () => {
    const preview = reportPreview(csvText, 2)

    expect(preview.columns).toEqual(['Year', 'Campaign', 'Status', 'Campaign type', 'Impr.', 'Clicks', 'Cost'])
    expect(preview.rows).toHaveLength(2)
    expect(preview.rows[0][1]).toBe('Demo | Search | Brand')
  })

  it('counts every row of the report', () => {
    expect(reportPreview(csvText, 2).rowCount).toBeGreaterThan(2)
  })

  it('gives nothing for a file that is not a report', () => {
    expect(reportPreview('hello', 2)).toBeNull()
  })
})
