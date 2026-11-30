'use client'

import React from 'react'
import StyledComponentsRegistry from './StyledComponentsRegistry'
import { AuthContextProvider } from '../context/AuthContext'
import { ThemeContextProvider } from '../context/ThemeContext'
import { StyledProvider } from '../context/StyledProvider'
import GlobalStyle from '../styles/GlobalStyles'
import { ChildrenProp } from '../types/ChildrenProp'

const Providers = ({ children }: ChildrenProp) => (
  <StyledComponentsRegistry>
    <AuthContextProvider>
      <ThemeContextProvider>
        <StyledProvider>
          <GlobalStyle />
          {children}
        </StyledProvider>
      </ThemeContextProvider>
    </AuthContextProvider>
  </StyledComponentsRegistry>
)

export default Providers
