'use client'

import React, { createContext, useContext, useSyncExternalStore } from 'react'
import { ChildrenProp } from '../types/ChildrenProp'
import { DEFAULT_THEME, THEME_ATTRIBUTE, THEME_STORAGE_KEY, Theme } from '../styles/themeMode'

export type { Theme }

type ThemeContextType = {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType>({
  theme: DEFAULT_THEME,
  toggleTheme: () => {},
})

export const readDocumentTheme = (): Theme =>
  document.documentElement.getAttribute(THEME_ATTRIBUTE) === 'dark' ? 'dark' : 'light'

const readDefaultTheme = (): Theme => DEFAULT_THEME

const subscribeToDocumentTheme = (onThemeChange: () => void) => {
  const observer = new MutationObserver(onThemeChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: [THEME_ATTRIBUTE] })
  return () => observer.disconnect()
}

const storeTheme = (theme: Theme) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    return
  }
}

export const useThemeProvider = () => {
  const theme = useSyncExternalStore(subscribeToDocumentTheme, readDocumentTheme, readDefaultTheme)

  const toggleTheme = () => {
    const nextTheme: Theme = readDocumentTheme() === 'light' ? 'dark' : 'light'
    document.documentElement.setAttribute(THEME_ATTRIBUTE, nextTheme)
    storeTheme(nextTheme)
  }

  return { theme, toggleTheme }
}

export const ThemeContextProvider = ({ children }: ChildrenProp) => {
  const { theme, toggleTheme } = useThemeProvider()
  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export const useTheme = (): ThemeContextType => {
  return useContext(ThemeContext)
}
