import { getCurrentInstance, onBeforeUnmount, ref } from 'vue'
import { HASH_MARK, SECTION_NAMES } from '../constants/sections.js'

function sectionInAddress() {
  const name = window.location?.hash?.replace(HASH_MARK, '') ?? ''
  return SECTION_NAMES.includes(name) ? name : null
}

export function useSection(fallback) {
  const section = ref(sectionInAddress() ?? fallback)

  function follow() {
    section.value = sectionInAddress() ?? fallback
  }

  function go(name) {
    section.value = name
    if (window.location) window.location.hash = `${HASH_MARK}${name}`
  }

  if (window.addEventListener) {
    window.addEventListener('hashchange', follow)
    if (getCurrentInstance()) onBeforeUnmount(() => window.removeEventListener('hashchange', follow))
  }

  return { section, go }
}
