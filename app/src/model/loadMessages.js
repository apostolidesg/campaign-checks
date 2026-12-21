import { CSV_EXTENSION, PROBLEM, PROBLEM_TEXT, UNCHANGED_TEXT } from '../constants/load.js'

export function problemOf(fileName, text) {
  if (!fileName.toLowerCase().endsWith(CSV_EXTENSION)) return PROBLEM.NOT_CSV
  if (text.trim() === '') return PROBLEM.EMPTY
  return PROBLEM.NO_CAMPAIGNS
}

export function rejectionText(problem, fileName, hasReport) {
  const reason = (PROBLEM_TEXT[problem] ?? PROBLEM_TEXT[PROBLEM.NO_CAMPAIGNS])(fileName)
  return hasReport ? `${reason} ${UNCHANGED_TEXT}` : reason
}

export function loadedText({ fileName, period, isReplace }) {
  const loaded = `Φορτώθηκε το «${fileName}», περίοδος ${period}.`
  return isReplace ? `${loaded} Ό,τι είχες γράψει έμεινε.` : loaded
}
