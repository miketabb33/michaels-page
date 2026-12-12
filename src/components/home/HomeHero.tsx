import React from 'react'
import styled, { css } from 'styled-components'
import { tabLandAndUp } from '../../styles/Responsive'
import RouterLink from '../../router/RouterLink'
import { PATH_VALUES } from '../../router/pathValues'
import { CALENDLY_URL } from '../../config/externalLinks'

const HeroSection = styled.section`
  padding: 3.2rem 3rem 4rem;
  max-width: 130rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2rem;

  ${tabLandAndUp(css`
    padding: 4.8rem 3rem 5rem;
  `)}
`

const Eyebrow = styled.span`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.2rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.accent};
`

const Headline = styled.h1`
  font-family: var(--font-bricolage), sans-serif;
  font-size: clamp(3.6rem, 6vw, 6rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.color.primary};
  margin: 0;
  max-width: 54rem;
`

const Pitch = styled.p`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.8rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.65;
  max-width: 54rem;
  margin: 0;
`

const CtaRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.6rem;
  margin-top: 0.8rem;
`

const PrimaryCta = styled.a`
  display: inline-flex;
  align-items: center;
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.5rem;
  font-weight: 500;
  padding: 1.1rem 2.4rem;
  background: ${({ theme }) => theme.color.primary};
  color: ${({ theme }) => theme.color.splash};
  border-radius: 10rem;
  text-decoration: none;
  transition: opacity 0.15s, transform 0.15s;

  &:hover {
    opacity: 0.88;
    transform: translateY(-1px);
  }
`

const SecondaryCta = styled(RouterLink)`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.5rem;
  font-weight: 400;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.6;
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    opacity: 1;
  }
`

const HomeHero = () => (
  <HeroSection>
    <Eyebrow>Senior Software Engineer</Eyebrow>
    <Headline>Reliable software, built fast.</Headline>
    <Pitch>
      I design, build, and ship production software for founders and small teams who need senior-level engineering.
    </Pitch>
    <CtaRow>
      <PrimaryCta href={CALENDLY_URL} target="_blank" rel="noreferrer">
        Book a free call
      </PrimaryCta>
      <SecondaryCta linkTo={PATH_VALUES.contact}>or send a message</SecondaryCta>
    </CtaRow>
  </HeroSection>
)

export default HomeHero
