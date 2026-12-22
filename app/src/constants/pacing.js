import { TONE } from './tones.js'

export const PACE = {
  ON: { key: 'on', tone: TONE.PASSED },
  SLOW: { key: 'slow', tone: TONE.FAILED },
  OVER: { key: 'over', tone: TONE.FAILED },
}

export const RESULT = {
  AHEAD: { key: 'ahead', tone: TONE.PASSED },
  BEHIND: { key: 'behind', tone: TONE.FAILED },
}


export const FULL_SHARE = 1
export const PERCENT_SCALE = 100
