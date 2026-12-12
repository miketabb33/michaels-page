import React from 'react'
import styled, { css } from 'styled-components'
import { NavLinkConfig } from '../../config/navConfig'
import { tabLandAndUp } from '../../styles/Responsive'
import { CALENDLY_URL } from '../../config/externalLinks'
import LogoLink from './LogoLink'
import NavigationMenu from './navigation-menu/NavigationMenu'
import { useNavigationTheme } from './useNavigationTheme'
import { MobileMenuButton, MobileMenuPanel, useMobileMenu } from './MobileMenu'

export const TOP_NAV_HEIGHT = '6rem'

const NavContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  height: ${TOP_NAV_HEIGHT};
  background: ${({ theme }) => theme.color.secondary};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid ${({ theme }) => theme.color.secondaryDark};
`

const NavInner = styled.div`
  max-width: 130rem;
  margin: 0 auto;
  padding: 0 3rem;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
`

const DesktopLinks = styled.ul`
  display: none;
  align-items: center;
  gap: 0.2rem;
  flex: 1;
  justify-content: center;

  ${tabLandAndUp(css`
    display: flex;
  `)}
`

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`

const ThemeIconBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  padding: 0.6rem;
  border-radius: 0.6rem;
  cursor: pointer;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.35;
  transition: opacity 0.15s, background 0.15s;

  &:hover {
    opacity: 0.8;
    background: ${({ theme }) => theme.color.hover};
  }

  svg {
    width: 1.8rem;
    height: 1.8rem;
  }
`

const DesktopThemeBtn = styled.div`
  display: none;
  ${tabLandAndUp(css`
    display: block;
  `)}
`

const BookCallButton = styled.a`
  display: none;
  align-items: center;
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.3rem;
  font-weight: 500;
  padding: 0.7rem 1.6rem;
  background: ${({ theme }) => theme.color.primary};
  color: ${({ theme }) => theme.color.splash};
  border-radius: 10rem;
  text-decoration: none;
  white-space: nowrap;
  transition: opacity 0.15s, transform 0.15s;

  &:hover {
    opacity: 0.88;
    transform: translateY(-1px);
  }

  ${tabLandAndUp(css`
    display: inline-flex;
  `)}
`

const MobileBookCallButton = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 5.2rem;
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.6rem;
  font-weight: 500;
  background: ${({ theme }) => theme.color.primary};
  color: ${({ theme }) => theme.color.splash};
  border-radius: 10rem;
  text-decoration: none;
`

const MobileThemeRow = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  min-height: 4.8rem;
  border: 1px solid ${({ theme }) => theme.color.secondaryDark};
  border-radius: 10rem;
  background: transparent;
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.5rem;
  color: ${({ theme }) => theme.color.text};
  cursor: pointer;

  svg {
    width: 1.8rem;
    height: 1.8rem;
  }
`

const ShowInLightTheme = styled.span`
  display: contents;

  html[data-theme='dark'] & {
    display: none;
  }
`

const ShowInDarkTheme = styled.span`
  display: none;

  html[data-theme='dark'] & {
    display: contents;
  }
`

const SunIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="4" />
    <line x1="12" y1="2" x2="12" y2="4" />
    <line x1="12" y1="20" x2="12" y2="22" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="2" y1="12" x2="4" y2="12" />
    <line x1="20" y1="12" x2="22" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
)

const MoonIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
)

type TopNavProps = {
  navConfig: NavLinkConfig[]
}

const TopNav = ({ navConfig }: TopNavProps) => {
  const { toggleTheme } = useNavigationTheme()
  const menu = useMobileMenu()

  return (
    <>
      <NavContainer>
        <NavInner>
          <LogoLink />
          <DesktopLinks>
            <NavigationMenu navConfig={navConfig} />
          </DesktopLinks>
          <NavActions>
            <BookCallButton href={CALENDLY_URL} target="_blank" rel="noreferrer">
              Book a Call
            </BookCallButton>
            <DesktopThemeBtn>
              <ThemeIconBtn onClick={toggleTheme} aria-label="Toggle theme">
                <ShowInDarkTheme>
                  <SunIcon />
                </ShowInDarkTheme>
                <ShowInLightTheme>
                  <MoonIcon />
                </ShowInLightTheme>
              </ThemeIconBtn>
            </DesktopThemeBtn>
            <MobileMenuButton isOpen={menu.isOpen} onClick={menu.toggle} buttonRef={menu.buttonRef} />
          </NavActions>
        </NavInner>
      </NavContainer>
      <MobileMenuPanel
        isOpen={menu.isOpen}
        onClose={menu.close}
        navConfig={navConfig}
        top={TOP_NAV_HEIGHT}
        footer={
          <>
            <MobileBookCallButton href={CALENDLY_URL} target="_blank" rel="noreferrer" onClick={menu.close}>
              Book a free call
            </MobileBookCallButton>
            <MobileThemeRow onClick={toggleTheme}>
              <ShowInDarkTheme>
                <SunIcon />
                Switch to light mode
              </ShowInDarkTheme>
              <ShowInLightTheme>
                <MoonIcon />
                Switch to dark mode
              </ShowInLightTheme>
            </MobileThemeRow>
          </>
        }
      />
    </>
  )
}

export default TopNav
