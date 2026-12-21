import { describe, expect, it } from 'vitest'
import { PROBLEM } from '../../constants/load.js'
import { loadedText, problemOf, rejectionText } from '../../model/loadMessages.js'

describe('problemOf', () => {
  it('tells a file that is not .csv first', () => {
    expect(problemOf('report.xlsx', 'Campaign,Clicks')).toBe(PROBLEM.NOT_CSV)
  })

  it('tells an empty file', () => {
    expect(problemOf('report.csv', ' \n ')).toBe(PROBLEM.EMPTY)
  })

  it('tells a .csv without campaigns', () => {
    expect(problemOf('Report.CSV', 'Day,Impr.\n2026-01-01,10')).toBe(PROBLEM.NO_CAMPAIGNS)
  })
})

describe('rejectionText', () => {
  it('says what is wrong and, when there is a report, that it stayed', () => {
    expect(rejectionText(PROBLEM.EMPTY, 'x.csv', true)).toBe('Το «x.csv» είναι άδειο. Τα τρέχοντα δεδομένα δεν άλλαξαν.')
    expect(rejectionText(PROBLEM.EMPTY, 'x.csv', false)).toBe('Το «x.csv» είναι άδειο.')
  })
})

describe('loadedText', () => {
  it('names the file and period, and on a new report says the typed values stayed', () => {
    expect(loadedText({ fileName: 'a.csv', period: 'All time', isReplace: false })).toBe(
      'Φορτώθηκε το «a.csv», περίοδος All time.',
    )
    expect(loadedText({ fileName: 'b.csv', period: 'All time', isReplace: true })).toBe(
      'Φορτώθηκε το «b.csv», περίοδος All time. Ό,τι είχες γράψει έμεινε.',
    )
  })
})
