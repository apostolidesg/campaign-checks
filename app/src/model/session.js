import { SESSION_KEY, SESSION_VERSION } from '../constants/session.js'
import { settingsFrom } from './settings.js'

const isText = (value) => typeof value === 'string'
const isRecord = (value) => typeof value === 'object' && value !== null && !Array.isArray(value)

function isSession(saved) {
  return (
    isRecord(saved) &&
    saved.version === SESSION_VERSION &&
    isText(saved.fileName) &&
    isText(saved.text) &&
    typeof saved.loadedOn === 'number' &&
    isRecord(saved.typedBySheet) &&
    isText(saved.activeSheetName)
  )
}

export function saveSession(storage, { fileName, text, loadedOn, typedBySheet, activeSheetName, settings }) {
  const session = { version: SESSION_VERSION, fileName, text, loadedOn, typedBySheet, activeSheetName, settings }
  try {
    storage.setItem(SESSION_KEY, JSON.stringify(session))
    return true
  } catch {
    return false
  }
}

export function loadSession(storage) {
  try {
    const saved = JSON.parse(storage.getItem(SESSION_KEY))
    if (!isSession(saved)) return null
    const { fileName, text, loadedOn, typedBySheet, activeSheetName } = saved
    return { fileName, text, loadedOn, typedBySheet, activeSheetName, settings: settingsFrom(saved.settings) }
  } catch {
    return null
  }
}

export function clearSession(storage) {
  try {
    storage.removeItem(SESSION_KEY)
    return true
  } catch {
    return false
  }
}
