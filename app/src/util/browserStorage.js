export function browserStorage() {
  try {
    return window.localStorage
  } catch {
    return null
  }
}
