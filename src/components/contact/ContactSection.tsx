'use client'

import React from 'react'
import styled, { css } from 'styled-components'
import { tabLandAndUp } from '../../styles/Responsive'
import { CALENDLY_URL } from '../../config/externalLinks'
import { MichaelTabb } from '../profile/Profile'
import Button from '../m-blocks/Button'
import ContactForm from './ContactForm'

const Section = styled.section`
  max-width: 110rem;
  margin: 0 auto;
  padding: 3.2rem 3rem 8rem;
  display: flex;
  flex-direction: column;
  gap: 4rem;

  ${tabLandAndUp(css`
    padding: 4.8rem 3rem 10rem;
    flex-direction: row;
    align-items: flex-start;
    gap: 6rem;
  `)}
`

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
  flex: 1;
`

const FormColumn = styled.div`
  flex: 1;
  width: 100%;
`

const Eyebrow = styled.span`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.2rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.accent};
`

const Heading = styled.h1`
  font-family: var(--font-bricolage), sans-serif;
  font-size: clamp(3.2rem, 5vw, 4.4rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.color.primary};
  margin: 0;
`

const Body = styled.p`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.6rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.65;
  max-width: 44rem;
  margin: 0;
`

const Divider = styled.hr`
  width: 100%;
  border: none;
  border-top: 1px solid ${({ theme }) => theme.color.secondaryDark};
  margin: 0.6rem 0;
`

const AltContact = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
`

const AltLabel = styled.p`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.5rem;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.6;
  margin: 0;
`

const EmailLink = styled.a`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.5rem;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.55;
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    opacity: 1;
  }
`

const ContactSection = () => (
  <Section>
    <Intro>
      <Eyebrow>Get in touch</Eyebrow>
      <Heading>Let&apos;s talk about your project.</Heading>
      <Body>
        Tell me a bit about what you need. I&apos;ll read it myself and get back to you within a business day.
      </Body>
      <Divider />
      <AltContact>
        <AltLabel>Prefer to talk it through?</AltLabel>
        <Button onClick={() => window.open(CALENDLY_URL, '_blank', 'noreferrer')}>Book a free call</Button>
        <EmailLink href={`mailto:${MichaelTabb.email}`}>or email me at {MichaelTabb.email}</EmailLink>
      </AltContact>
    </Intro>
    <FormColumn>
      <ContactForm />
    </FormColumn>
  </Section>
)

export default ContactSection
