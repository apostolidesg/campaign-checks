import { watchEffect } from 'vue'
import { TITLE_SEPARATOR, TOOL_NAME } from '../constants/sheet.js'

export function useDocumentTitle(pageName) {
  watchEffect(() => {
    if (typeof document === 'undefined' || !document) return
    document.title = pageName.value ? `${pageName.value}${TITLE_SEPARATOR}${TOOL_NAME}` : TOOL_NAME
  })
}
