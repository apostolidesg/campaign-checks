import { MAIN_HEADING } from '../constants/site.js'
import { NOT_A_TAB_STOP } from '../constants/tabs.js'

export function browserPage() {
  return {
    setTitle(title) {
      document.title = title
    },
    focusMainHeading() {
      const heading = document.querySelector(MAIN_HEADING)
      if (heading === null) return
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', NOT_A_TAB_STOP)
      heading.focus()
    },
  }
}
