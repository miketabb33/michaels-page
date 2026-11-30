import { ArticleMeta, fetchArticleManifest } from '../network/articleClient'

let manifest: Promise<ArticleMeta[]> | null = null

export const loadArticleManifest = (): Promise<ArticleMeta[]> => {
  manifest ??= fetchArticleManifest()
  return manifest
}
