import { readStoredLanguage, useLanguageStore } from '~/stores/languageStore'

/**
 * Pages are prerendered in the default language. A visitor who picked another
 * language earlier gets it applied once hydration has fully finished (including
 * async page components), so the server HTML and the first client render match.
 */
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hooks.hookOnce('app:suspense:resolve', () => {
    const stored = readStoredLanguage()
    const store = useLanguageStore(nuxtApp.$pinia as any)
    if (stored && stored !== store.selectedLanguage) {
      store.selectedLanguage = stored
    }
  })
})
