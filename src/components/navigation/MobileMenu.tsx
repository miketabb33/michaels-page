import React, { ReactNode, useCallback, useEffect, useRef, useState } from 'react'
import styled, { css, keyframes } from 'styled-components'
import { NavLinkConfig } from '../../config/navConfig'
import { tabLandAndUp } from '../../styles/Responsive'
import Link from 'next/link'
import { useRouter } from '../../router/useRouter'

const PANEL_ID = 'mobile-menu-panel'

export const useMobileMenu = () => {
  const { pathname } = useRouter()
  // The page the menu was opened on. Navigating anywhere else closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const isOpen = openOn === pathname
  const buttonRef = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => setOpenOn(null), [])
  const toggle = useCallback(() => setOpenOn((page) => (page === pathname ? null : pathname)), [pathname])

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpenOn(null)
      buttonRef.current?.focus()
    }

    // Close if the window grows to the desktop layout, where the menu is hidden.
    const desktop = window.matchMedia('(min-width: 56.25em)')
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpenOn(null)
    }

    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpoint)

    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [isOpen])

  return { isOpen, close, toggle, buttonRef }
}

const hideOnDesktop = css`
  ${tabLandAndUp(css`
    display: none;
  `)}
`

const ToggleButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  height: 4.4rem;
  padding: 0 0.4rem 0 1.2rem;
  margin-right: -0.4rem;
  background: transparent;
  border: none;
  border-radius: 0.8rem;
  color: ${({ theme }) => theme.color.text};
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.4rem;
  font-weight: 500;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.color.primary};
    outline-offset: 2px;
  }

  ${hideOnDesktop}
`

const Bars = styled.span<{ $open: boolean }>`
  position: relative;
  width: 2.4rem;
  height: 2.4rem;

  &::before,
  &::after {
    content: '';
    position: absolute;
    left: 0.3rem;
    right: 0.3rem;
    height: 2px;
    border-radius: 2px;
    background: currentColor;
    transition: transform 0.2s ease;
  }

  &::before {
    top: 0.8rem;
    ${({ $open }) => $open && 'transform: translateY(0.35rem) rotate(45deg);'}
  }

  &::after {
    bottom: 0.8rem;
    ${({ $open }) => $open && 'transform: translateY(-0.35rem) rotate(-45deg);'}
  }

  @media (prefers-reduced-motion: reduce) {
    &::before,
    &::after {
      transition: none;
    }
  }
`

type MobileMenuButtonProps = {
  isOpen: boolean
  onClick: () => void
  buttonRef: React.RefObject<HTMLButtonElement | null>
}

export const MobileMenuButton = ({ isOpen, onClick, buttonRef }: MobileMenuButtonProps) => (
  <ToggleButton ref={buttonRef} onClick={onClick} aria-expanded={isOpen} aria-controls={PANEL_ID}>
    {isOpen ? 'Close' : 'Menu'}
    <Bars $open={isOpen} aria-hidden="true" />
  </ToggleButton>
)

const slideIn = keyframes`
  from { opacity: 0; transform: translateY(-0.8rem); }
  to { opacity: 1; transform: translateY(0); }
`

const Panel = styled.div<{ $top: string }>`
  position: fixed;
  top: ${({ $top }) => $top};
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 99;
  display: flex;
  flex-direction: column;
  padding: 1.6rem 3rem calc(3.2rem + env(safe-area-inset-bottom));
  background: ${({ theme }) => theme.color.splash};
  overflow-y: auto;
  animation: ${slideIn} 0.2s ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  ${hideOnDesktop}
`

const LinkList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`

const LinkItem = styled.li`
  border-bottom: 1px solid ${({ theme }) => theme.color.secondaryDark};
`

const PanelLink = styled(Link)<{ $current: boolean }>`
  display: flex;
  text-decoration: none;
  align-items: center;
  gap: 1rem;
  min-height: 6.4rem;
  font-family: var(--font-bricolage), sans-serif;
  font-size: 3rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme, $current }) => ($current ? theme.color.primary : theme.color.text)};
  -webkit-tap-highlight-color: transparent;

  &::after {
    content: '';
    width: 0.8rem;
    height: 0.8rem;
    border-radius: 50%;
    background: ${({ theme }) => theme.color.accent};
    visibility: ${({ $current }) => ($current ? 'visible' : 'hidden')};
  }

  &:active {
    color: ${({ theme }) => theme.color.primary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.color.primary};
    outline-offset: 2px;
  }
`

const PanelFooter = styled.div`
  margin-top: auto;
  padding-top: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`

type MobileMenuPanelProps = {
  isOpen: boolean
  onClose: () => void
  navConfig: NavLinkConfig[]
  top: string
  footer: ReactNode
}

export const MobileMenuPanel = ({ isOpen, onClose, navConfig, top, footer }: MobileMenuPanelProps) => {
  const { pathname } = useRouter()
  if (!isOpen) return null

  return (
    <Panel id={PANEL_ID} $top={top}>
      <nav aria-label="Main">
        <LinkList>
          {navConfig.map(({ label, linkTo }) => {
            const current = pathname === linkTo
            return (
              <LinkItem key={linkTo}>
                <PanelLink
                  href={linkTo}
                  $current={current}
                  aria-current={current ? 'page' : undefined}
                  onClick={current ? onClose : undefined}
                >
                  {label}
                </PanelLink>
              </LinkItem>
            )
          })}
        </LinkList>
      </nav>
      <PanelFooter>{footer}</PanelFooter>
    </Panel>
  )
}
