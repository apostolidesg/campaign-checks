import { DEFAULT_SETTINGS, FEWEST_DAYS_IN_A_PAUSE } from '../constants/settings.js'

export function isPauseLength(value) {
  return Number.isInteger(value) && value >= FEWEST_DAYS_IN_A_PAUSE
}

export function settingsFrom(saved) {
  const savedPause = saved?.shortestPauseInDays
  return { shortestPauseInDays: isPauseLength(savedPause) ? savedPause : DEFAULT_SETTINGS.shortestPauseInDays }
}
