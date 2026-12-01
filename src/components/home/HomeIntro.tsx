import React from 'react'
import styled, { css } from 'styled-components'
import Image from '../m-blocks/Image'
import Icon from '../m-blocks/Icon'
import { MichaelTabb } from '../profile/Profile'
import { tabLandAndUp } from '../../styles/Responsive'

const Section = styled.section`
  padding: 4rem 3rem;
  max-width: 130rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2.4rem;

  ${tabLandAndUp(css`
    flex-direction: row;
    align-items: center;
    gap: 4rem;
  `)}
`

const PhotoWrap = styled.div`
  flex-shrink: 0;
`

const Portrait = styled(Image).attrs({ imageName: 'portrait' })`
  width: 11rem;
  height: 11rem;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  box-shadow: 0 0 0 3px ${({ theme }) => theme.color.splash}, 0 0 0 5px ${({ theme }) => theme.color.primary},
    0 8px 40px ${({ theme }) => theme.color.hover};
`

const TextContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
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
  margin: 0;
`

const LocationTag = styled.span`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.4rem;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.5;
  margin-left: 0.5em;
`

const Bio = styled.p`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.6rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.7;
  max-width: 58rem;
  margin: 0;
`

const AvailabilityNote = styled.p`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.4rem;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.55;
  margin: 0;
`

const SocialRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 0.4rem;
`

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.6rem 1.3rem;
  border: 1px solid ${({ theme }) => theme.color.secondaryDark};
  border-radius: 0.8rem;
  text-decoration: none;
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.3rem;
  font-weight: 400;
  color: ${({ theme }) => theme.color.text};
  opacity: 0.65;
  transition: all 0.15s ease;

  &:hover {
    opacity: 1;
    border-color: ${({ theme }) => theme.color.primary};
    color: ${({ theme }) => theme.color.primary};
    background: ${({ theme }) => theme.color.hover};
  }
`

const SocialIcon = styled(Icon)`
  width: 1.5rem;
  height: 1.5rem;
`

const HomeIntro = () => (
  <Section>
    <PhotoWrap>
      <Portrait />
    </PhotoWrap>
    <TextContent>
      <Eyebrow>Hi, I&apos;m {MichaelTabb.name.split(' ')[0]}</Eyebrow>
      <Heading>
        {MichaelTabb.title} <LocationTag>· {MichaelTabb.location}</LocationTag>
      </Heading>
      <Bio>
        For eight years I&apos;ve been writing production software at enterprise scale, picking up new languages and
        frameworks as I went. TypeScript, React, C# and Swift are the ones I use most, but that&apos;s far from the full
        list. I&apos;m not a firm, just one person. So when you hire me, you get me writing the code, not an account
        manager handing it off to someone you&apos;ve never met. I still think writing software is fun, and that&apos;s
        a big part of why I do this.
      </Bio>
      <AvailabilityNote>
        Currently taking on part-time work: evenings and weekends, about 10&ndash;15 hours a week, East Coast time.
      </AvailabilityNote>
      <SocialRow>
        <SocialLink href="https://www.linkedin.com/in/michael-tabb-24b34488/" target="_blank" rel="noreferrer">
          <SocialIcon iconName="linkedin" />
          LinkedIn
        </SocialLink>
        <SocialLink href="https://github.com/miketabb33" target="_blank" rel="noreferrer">
          <SocialIcon iconName="github" />
          GitHub
        </SocialLink>
        <SocialLink href={`mailto:${MichaelTabb.email}`}>{MichaelTabb.email}</SocialLink>
      </SocialRow>
    </TextContent>
  </Section>
)

export default HomeIntro
