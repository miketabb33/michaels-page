'use client'

import React from 'react'
import { ArticleMeta, sortArticlesByNewest } from '../../network/articleClient'
import ArticlesList from '../article/ArticlesList'
import styled from 'styled-components'
import HomeHero from './HomeHero'
import HomeTestimonial from './HomeTestimonial'

const PageWrap = styled.div`
  max-width: 130rem;
  margin: 0 auto;
  padding-bottom: 8rem;
`

const Divider = styled.div`
  height: 1px;
  background: ${({ theme }) => theme.color.secondaryDark};
  margin: 0 3rem;
`

const ArticlesHeader = styled.div`
  padding: 3.6rem 3rem 2.4rem;
  display: flex;
  align-items: baseline;
  gap: 1.4rem;
`

const Eyebrow = styled.span`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.1rem;
  font-weight: 500;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.accent};
`

const SectionTitle = styled.h2`
  font-family: var(--font-bricolage), sans-serif;
  font-size: 2.8rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.color.text};
  margin: 0;
`

type HomeProps = {
  articles: ArticleMeta[]
}

const Home = ({ articles }: HomeProps) => {
  return (
    <PageWrap>
      <HomeHero />
      <Divider />
      <HomeTestimonial />
      <Divider />
      <ArticlesHeader>
        <Eyebrow>Writing</Eyebrow>
        <SectionTitle>Articles</SectionTitle>
      </ArticlesHeader>
      <ArticlesList articles={sortArticlesByNewest(articles)} />
    </PageWrap>
  )
}

export default Home
