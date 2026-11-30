'use client'

import React from 'react'
import { ArticleMeta } from '../../network/articleClient'
import { ArticleLayout } from '../m-blocks/Layout'
import H1 from '../m-blocks/typography/H1'
import ArticleBody from './ArticleBody'
import ArticleHeader from './ArticleHeader'
import { readingTimeInMinutes } from './readingTime'

type ArticleViewProps = {
  articleMeta: ArticleMeta
  articleBody: string
}

const ArticleView = ({ articleMeta, articleBody }: ArticleViewProps) => {
  return (
    <ArticleLayout>
      <ArticleHeader articleMeta={articleMeta} readingTime={readingTimeInMinutes(articleBody)} />
      <ArticleBody articleBody={articleBody} />
    </ArticleLayout>
  )
}

export const ArticleNotFound = () => (
  <ArticleLayout>
    <H1>No Article Found</H1>
  </ArticleLayout>
)

export default ArticleView
