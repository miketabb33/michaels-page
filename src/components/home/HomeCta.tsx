import React from 'react'
import styled from 'styled-components'
import RouterLink from '../../router/RouterLink'
import { PATH_VALUES } from '../../router/pathValues'
import { CALENDLY_URL } from '../../config/externalLinks'

const Section = styled.section`
  max-width: 130rem;
  margin: 0 auto;
  padding: 2rem 3rem 6rem;
`

const Card = styled.div`
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.secondaryDark};
  border-radius: 1.6rem;
  padding: 4rem 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.2rem;
`

const Heading = styled.h2`
  font-family: var(--font-bricolage), sans-serif;
  font-size: clamp(2.4rem, 4vw, 3.2rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.color.primary};
  margin: 0;
`

const Body = styled.p`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.6rem;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.65;
  max-width: 48rem;
  margin: 0;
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
  margin-top: 0.8rem;
  transition: opacity 0.15s, transform 0.15s;

  &:hover {
    opacity: 0.88;
    transform: translateY(-1px);
  }
`

const SecondaryCta = styled(RouterLink)`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.4rem;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.55;
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    opacity: 1;
  }
`

const HomeCta = () => (
  <Section>
    <Card>
      <Heading>Have a project in mind?</Heading>
      <Body>Book a free call to talk through what you need, or send a message and I&apos;ll get back to you.</Body>
      <PrimaryCta href={CALENDLY_URL} target="_blank" rel="noreferrer">
        Book a free call
      </PrimaryCta>
      <SecondaryCta linkTo={PATH_VALUES.contact}>or send a message</SecondaryCta>
    </Card>
  </Section>
)

export default HomeCta
