import { defineStore } from 'pinia'
import translations from '~/lang/translation'

export type Language = 'Japanese' | 'English'

export const DEFAULT_LANGUAGE: Language = 'Japanese'
const STORAGE_KEY = 'lang'

export function readStoredLanguage(): Language | null {
  if (!import.meta.client) return null
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'Japanese' || value === 'English' ? value : null
  } catch {
    return null
  }
}

export const useLanguageStore = defineStore('language', {
  // Only the selected language lives in state. The translations stay a module
  // constant so they are not serialized into every prerendered page's payload.
  state: () => ({
    selectedLanguage: (readStoredLanguage() || DEFAULT_LANGUAGE) as Language,
  }),
  getters: {
    t(state) {
      return translations[state.selectedLanguage]
    },
  },
  actions: {
    changeLanguage(lang: Language) {
      this.selectedLanguage = lang
      if (import.meta.client) {
        try {
          localStorage.setItem(STORAGE_KEY, lang)
        } catch {
          // Storage can be unavailable (private mode, blocked cookies).
        }
      }
    },
  },
})
