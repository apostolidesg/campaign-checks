import { HEAD_MARK } from '../constants/head.js'
import { MAIN_HEADING } from '../constants/site.js'
import { NOT_A_TAB_STOP } from '../constants/tabs.js'
import { headTags } from './pageHead.js'

export function browserPage() {
  return {
    setHead(head) {
      document.title = head.title
      document.documentElement.lang = head.language
      for (const old of document.head.querySelectorAll(`[${HEAD_MARK}]`)) old.remove()
      for (const { tag, attributes } of headTags(head)) {
        const element = document.createElement(tag)
        for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value)
        element.setAttribute(HEAD_MARK, '')
        document.head.append(element)
      }
    },
    openAfresh(address) {
      window.location.assign(address)
    },
    focusMainHeading() {
      const heading = document.querySelector(MAIN_HEADING)
      if (heading === null) return
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', NOT_A_TAB_STOP)
      heading.focus()
    },
  }
}
