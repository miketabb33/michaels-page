import React from 'react'
import styled, { css } from 'styled-components'
import { tabLandAndUp } from '../../styles/Responsive'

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
  gap: 1.6rem;

  ${tabLandAndUp(css`
    grid-template-columns: repeat(3, 1fr);
  `)}
`

const Card = styled.div`
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.secondaryDark};
  border-radius: 1.2rem;
  padding: 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`

const Step = styled.span`
  font-family: var(--font-bricolage), sans-serif;
  font-size: 1.3rem;
  font-weight: 800;
  color: ${({ theme }) => theme.color.primary};
`

const CardTitle = styled.h3`
  font-family: var(--font-bricolage), sans-serif;
  font-size: 1.9rem;
  font-weight: 700;
  color: ${({ theme }) => theme.color.text};
  margin: 0;
`

const CardBody = styled.p`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.45rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.65;
  margin: 0;
`

const steps = [
  {
    step: '01',
    title: 'You get an estimate up front',
    body: "We start with a call where you walk me through what you want. I turn that into a simple list of what \"done\" looks like and give you an estimate based on it. It's my best honest number before I've seen your code, and if anything changes, you'll hear about it from me early.",
  },
  {
    step: '02',
    title: 'Billed hourly',
    body: "You only pay for the hours I actually work. No retainers, no minimums. If it starts to look like we'll go over the estimate, I'll tell you before it happens, not on the invoice.",
  },
  {
    step: '03',
    title: 'You always know where things stand',
    body: "You get access to the same task list I work from, so you can check progress whenever you want. We'll also set up regular check-ins on whatever schedule works for you, whether that's weekly or every couple of weeks.",
  },
]

const HomeHowIWork = () => (
  <Section>
    <Eyebrow>Process</Eyebrow>
    <Heading>How I work.</Heading>
    <Grid>
      {steps.map(({ step, title, body }) => (
        <Card key={step}>
          <Step>{step}</Step>
          <CardTitle>{title}</CardTitle>
          <CardBody>{body}</CardBody>
        </Card>
      ))}
    </Grid>
  </Section>
)

export default HomeHowIWork
