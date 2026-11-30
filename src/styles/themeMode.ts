export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'theme'
export const THEME_ATTRIBUTE = 'data-theme'
export const DEFAULT_THEME: Theme = 'light'

export const applyStoredTheme = (storageKey: string, attribute: string, defaultTheme: string) => {
  let stored: string | null = null
  try {
    stored = localStorage.getItem(storageKey)
  } catch {
    stored = null
  }
  document.documentElement.setAttribute(attribute, stored === 'dark' ? 'dark' : defaultTheme)
}

export const themeInitScript = `(${applyStoredTheme.toString()})('${THEME_STORAGE_KEY}','${THEME_ATTRIBUTE}','${DEFAULT_THEME}')`
