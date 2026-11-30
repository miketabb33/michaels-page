'use client'

import React from 'react'
import { DefaultTheme, ThemeProvider } from 'styled-components'
import { ChildrenProp } from '../types/ChildrenProp'
import { colorTokens } from '../styles/colorTokens'
import { themeColorVars } from '../styles/ThemeColor'
import { themeSpacing } from '../styles/ThemeSpacing'
import { themeShadow } from '../styles/ThemeShadow'

const theme: DefaultTheme = {
  color: themeColorVars,
  staticColor: colorTokens,
  spacing: themeSpacing,
  shadow: themeShadow,
}

export const StyledProvider = ({ children }: ChildrenProp) => {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}
