'use client'

import React from 'react'
import { ArticleMeta, sortArticlesByNewest } from '../../network/articleClient'
import ArticlesList from '../article/ArticlesList'
import styled from 'styled-components'
import HomeHero from './HomeHero'
import HomeIntro from './HomeIntro'
import HomeHowIWork from './HomeHowIWork'
import HomeProof from './HomeProof'
import HomeCta from './HomeCta'

const PageWrap = styled.div`
  max-width: 130rem;
  margin: 0 auto;
  padding-bottom: 6rem;
`

const Divider = styled.div`
  height: 1px;
  background: ${({ theme }) => theme.color.secondaryDark};
  margin: 0 3rem;
`

const WritingSection = styled.div`
  padding: 2rem 3rem 4rem;
`

const WritingHeader = styled.div`
  padding-bottom: 1.6rem;
`

const Eyebrow = styled.span`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.1rem;
  font-weight: 500;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.accent};
  opacity: 0.7;
`

type HomeProps = {
  articles: ArticleMeta[]
}

const Home = ({ articles }: HomeProps) => {
  return (
    <PageWrap>
      <HomeHero />
      <Divider />
      <HomeIntro />
      <Divider />
      <HomeHowIWork />
      <Divider />
      <HomeProof />
      <HomeCta />
      {articles.length > 0 && (
        <>
          <Divider />
          <WritingSection>
            <WritingHeader>
              <Eyebrow>A few things I&apos;ve written</Eyebrow>
            </WritingHeader>
            <ArticlesList articles={sortArticlesByNewest(articles)} />
          </WritingSection>
        </>
      )}
    </PageWrap>
  )
}

export default Home
