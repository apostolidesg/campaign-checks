import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { DEFAULT_LANGUAGE, LANGUAGES } from '../constants/languages.js'
import { TEXTS } from '../constants/texts.js'
import { pathOf } from '../util/addresses.js'

export function useTexts() {
  const route = useRoute()
  const language = computed(() => route.meta.language ?? DEFAULT_LANGUAGE)
  const texts = computed(() => TEXTS[language.value])
  const languages = computed(() =>
    LANGUAGES.map(({ code, short, name }) => ({ code, short, name, path: `${pathOf(route.meta.page, code)}${route.hash}` })),
  )

  function pathTo(page) {
    return pathOf(page, language.value)
  }

  return { language, texts, languages, pathTo }
}
