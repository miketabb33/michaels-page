import type { MetadataRoute } from 'next'
import { loadArticleManifest } from './articleManifest'
import { SITE_URL } from './siteMetadata'

export const dynamic = 'force-static'

const STATIC_PAGES: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/projects/', priority: 0.8 },
  { path: '/contact/', priority: 0.8 },
  { path: '/recommended-books/', priority: 0.5 },
  { path: '/my-trading-card-worth/', priority: 0.4 },
  { path: '/pong/', priority: 0.3 },
  { path: '/tic-tac-toe/', priority: 0.3 },
]

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const articles = (await loadArticleManifest()).filter((article) => !article.hideInProd)

  return [
    ...STATIC_PAGES.map(({ path, priority }) => ({ url: `${SITE_URL}${path}`, priority })),
    ...articles.map((article) => {
      const createdOn = new Date(article.createdOn)
      return {
        url: `${SITE_URL}/article/${article.slug}/`,
        priority: 0.6,
        ...(isNaN(createdOn.getTime()) ? {} : { lastModified: createdOn }),
      }
    }),
  ]
}

export default sitemap
