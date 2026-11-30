import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../../../components/layouts/NavLayout'
import ArticleView, { ArticleNotFound } from '../../../components/article/ArticleView'
import { fetchArticle, findArticleBySlug } from '../../../network/articleClient'
import { loadArticleManifest } from '../../articleManifest'
import { pageMetadata } from '../../pageMetadata'
import { SITE_DESCRIPTION } from '../../siteMetadata'

type ArticlePageProps = {
  params: Promise<{ slug: string }>
}

export const generateStaticParams = async () => {
  const articles = await loadArticleManifest()
  return articles.map((article) => ({ slug: article.slug }))
}

export const generateMetadata = async ({ params }: ArticlePageProps): Promise<Metadata> => {
  const { slug } = await params
  const article = findArticleBySlug(await loadArticleManifest(), slug)

  if (!article) {
    return pageMetadata({
      title: 'Article Not Found',
      description: SITE_DESCRIPTION,
      path: `/article/${slug}`,
    })
  }

  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/article/${article.slug}`,
    image: article.thumbnailUrl,
  })
}

const ArticlePage = async ({ params }: ArticlePageProps) => {
  const { slug } = await params
  const article = findArticleBySlug(await loadArticleManifest(), slug)

  if (!article) {
    return (
      <NavLayout>
        <ArticleNotFound />
      </NavLayout>
    )
  }

  const articleBody = await fetchArticle(article.path)

  return (
    <NavLayout>
      <ArticleView articleMeta={article} articleBody={articleBody} />
    </NavLayout>
  )
}

export default ArticlePage
