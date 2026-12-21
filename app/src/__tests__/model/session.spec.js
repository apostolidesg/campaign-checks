import { describe, expect, it } from 'vitest'
import { SAVE } from '../../constants/session.js'
import { clearSession, loadSession, saveSession } from '../../model/session.js'
import { dayOf } from '../../util/days.js'
import { createMemoryStorage } from '../helpers/memoryStorage.js'

const session = {
  fileName: 'Campaign report.csv',
  text: 'Campaign report\nAll time\nYear,Campaign,Clicks\n2026,Demo,10\n',
  loadedOn: dayOf(2026, 11, 21),
  typedBySheet: { 2026: { Demo: { totalTarget: 1000, totalCost: null, kpi: 'Views' } } },
  activeSheetName: '2026',
  settings: { shortestPauseInDays: 10 },
}

describe('what the browser keeps', () => {
  it('gives back what was saved', () => {
    const storage = createMemoryStorage()

    expect(saveSession(storage, session)).toBe(SAVE.KEPT)
    expect(loadSession(storage)).toEqual(session)
  })

  it('gives the usual settings to a report that was kept without any', () => {
    const storage = createMemoryStorage()
    const { settings, ...keptBeforeSettings } = session
    saveSession(storage, keptBeforeSettings)
    const [key] = storage.keys()
    const { settings: saved, ...older } = JSON.parse(storage.getItem(key))
    storage.setItem(key, JSON.stringify(older))

    expect(loadSession(storage)).toEqual({ ...keptBeforeSettings, settings: { shortestPauseInDays: 7 } })
  })

  it('gives the usual settings in place of ones it cannot understand', () => {
    const storage = createMemoryStorage()
    saveSession(storage, { ...session, settings: { shortestPauseInDays: 'many' } })

    expect(loadSession(storage).settings).toEqual({ shortestPauseInDays: 7 })
  })

  it('has nothing before the first save', () => {
    expect(loadSession(createMemoryStorage())).toBeNull()
  })

  it('has nothing after it is cleared', () => {
    const storage = createMemoryStorage()
    saveSession(storage, session)

    expect(clearSession(storage)).toBe(true)
    expect(loadSession(storage)).toBeNull()
    expect(storage.keys()).toEqual([])
  })

  it('ignores what it cannot understand', () => {
    const storage = createMemoryStorage()
    saveSession(storage, session)
    const [key] = storage.keys()
    const saved = JSON.parse(storage.getItem(key))
    const broken = [
      'not json',
      'null',
      '[]',
      JSON.stringify({ ...saved, version: 99 }),
      JSON.stringify({ ...saved, text: 5 }),
      JSON.stringify({ ...saved, loadedOn: 'yesterday' }),
      JSON.stringify({ ...saved, typedBySheet: ['2026'] }),
      JSON.stringify({ ...saved, activeSheetName: null }),
    ]

    for (const value of broken) {
      storage.setItem(key, value)
      expect(loadSession(storage)).toBeNull()
    }
  })

  it('says so when the browser refuses to keep anything', () => {
    const refusingStorage = {
      ...createMemoryStorage(),
      setItem() {
        throw new Error('SecurityError')
      },
    }

    expect(saveSession(refusingStorage, session)).toBe(SAVE.REFUSED)
    expect(saveSession(null, session)).toBe(SAVE.REFUSED)
    expect(loadSession(null)).toBeNull()
    expect(clearSession(null)).toBe(false)
  })

  it('tells a full storage apart, as browsers name it', () => {
    for (const name of ['QuotaExceededError', 'NS_ERROR_DOM_QUOTA_REACHED']) {
      const fullStorage = {
        ...createMemoryStorage(),
        setItem() {
          throw new DOMException('full', name)
        },
      }
      expect(saveSession(fullStorage, session)).toBe(SAVE.FULL)
    }
  })
})
