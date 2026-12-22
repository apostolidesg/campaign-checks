import { computed, inject, provide } from 'vue'
import { DEFAULT_LANGUAGE } from '../constants/languages.js'
import { TEXTS } from '../constants/texts.js'

const TOOL_TEXTS = Symbol('tool texts')

export function provideToolTexts(language) {
  provide(TOOL_TEXTS, { language, texts: computed(() => TEXTS[language.value].tool) })
}

export function useToolTexts() {
  return inject(TOOL_TEXTS, () => {
    const language = computed(() => DEFAULT_LANGUAGE)
    return { language, texts: computed(() => TEXTS[language.value].tool) }
  }, true)
}
