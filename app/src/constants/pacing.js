import { TONE } from './tones.js'

export const PACE = {
  ON: { key: 'on', label: 'Στον ρυθμό', tone: TONE.PASSED },
  SLOW: { key: 'slow', label: 'Ξοδεύει αργά', tone: TONE.FAILED },
  OVER: { key: 'over', label: 'Πέρασε το budget', tone: TONE.FAILED },
}

export const RESULT = {
  AHEAD: { key: 'ahead', label: 'Μπροστά από το κόστος', tone: TONE.PASSED },
  BEHIND: { key: 'behind', label: 'Πίσω από το κόστος', tone: TONE.FAILED },
}

export const PACE_RULE = 'Στον ρυθμό: το Cost % είναι τουλάχιστον το 90% του Days %. Στο Excel: Cost% / DAYS %.'
export const RESULT_RULE = 'Μπροστά: το Target % είναι ίσο ή πάνω από το Cost %. Στο Excel: COST% / TARGET %.'

export const FULL_SHARE = 1
export const PERCENT_SCALE = 100
