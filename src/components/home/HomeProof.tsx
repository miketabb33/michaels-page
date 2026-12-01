import React from 'react'
import styled, { css } from 'styled-components'
import { tabLandAndUp } from '../../styles/Responsive'
import { PATH_VALUES } from '../../router/pathValues'
import HomeTestimonial from './HomeTestimonial'

const Section = styled.section`
  padding: 4rem 3rem;
  max-width: 130rem;
  margin: 0 auto;
`

const Eyebrow = styled.span`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.1rem;
  font-weight: 500;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.accent};
`

const Heading = styled.h2`
  font-family: var(--font-bricolage), sans-serif;
  font-size: clamp(2.6rem, 4vw, 3.4rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.color.text};
  margin: 1rem 0 2.8rem;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: stretch;

  ${tabLandAndUp(css`
    grid-template-columns: 1fr 1fr;
  `)}
`

const CaseStudyCard = styled.a`
  height: 100%;
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.secondaryDark};
  border-radius: 1.4rem;
  padding: 3rem 3.2rem 2.8rem;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  text-decoration: none;
  transition: border-color 0.15s, transform 0.15s, box-shadow 0.15s;

  &:hover {
    border-color: ${({ theme }) => theme.color.primary};
    transform: translateY(-3px);
    box-shadow: 0 16px 48px ${({ theme }) => theme.color.hover};
  }
`

const CaseStudyEyebrow = styled.span`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.1rem;
  font-weight: 500;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.accent};
`

const CaseStudyTitle = styled.h3`
  font-family: var(--font-bricolage), sans-serif;
  font-size: 2.2rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.color.text};
  margin: 0;
`

const CaseStudyBody = styled.p`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.5rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.65;
  margin: 0;
  flex: 1;
`

const CaseStudyLink = styled.span`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.35rem;
  font-weight: 500;
  color: ${({ theme }) => theme.color.primary};
`

const HomeProof = () => (
  <Section>
    <Eyebrow>Proof</Eyebrow>
    <Heading>Recent work.</Heading>
    <Grid>
      <CaseStudyCard href={PATH_VALUES.myTradingCardWorth}>
        <CaseStudyEyebrow>Case Study</CaseStudyEyebrow>
        <CaseStudyTitle>TCG Valor</CaseStudyTitle>
        <CaseStudyBody>
          A web app and iOS app I designed and built solo, backend included, to track and price my own 4,000+ card
          Pokemon collection. It&apos;s not trying to be a business. It&apos;s proof I can take a project from idea to
          production across platforms.
        </CaseStudyBody>
        <CaseStudyLink>Read the story →</CaseStudyLink>
      </CaseStudyCard>
      <HomeTestimonial />
    </Grid>
  </Section>
)

export default HomeProof
