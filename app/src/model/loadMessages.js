import { CSV_EXTENSION, PROBLEM } from '../constants/load.js'
import { fillText } from '../util/fillText.js'

export function problemOf(fileName, text) {
  if (!fileName.toLowerCase().endsWith(CSV_EXTENSION)) return PROBLEM.NOT_CSV
  if (text.trim() === '') return PROBLEM.EMPTY
  return PROBLEM.NO_CAMPAIGNS
}

export function rejectionText(problem, fileName, hasReport, texts) {
  const reason = fillText(texts[problem] ?? texts[PROBLEM.NO_CAMPAIGNS], { fileName })
  return hasReport ? `${reason} ${texts.unchanged}` : reason
}

export function loadedText({ fileName, period, isReplace }, texts) {
  const loaded = fillText(texts.loaded, { fileName, period })
  return isReplace ? `${loaded} ${texts.keptTyped}` : loaded
}
