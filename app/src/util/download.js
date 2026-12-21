import { RELEASE_FILE_AFTER_MILLISECONDS } from '../constants/download.js'

export function downloadFile(bytes, fileName, mimeType) {
  const url = URL.createObjectURL(new Blob([bytes], { type: mimeType }))
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  // Safari reads the file after the click returns, so releasing it at once cancels the download.
  setTimeout(() => URL.revokeObjectURL(url), RELEASE_FILE_AFTER_MILLISECONDS)
}
