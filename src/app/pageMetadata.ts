import type { Metadata } from 'next'
import { SITE_IMAGE, SITE_NAME } from './siteMetadata'

type PageMetadataArgs = {
  title: string
  description: string
  path: string
  image?: string
}

export const pageMetadata = ({ title, description, path, image = SITE_IMAGE }: PageMetadataArgs): Metadata => {
  const fullTitle = `${SITE_NAME} | ${title}`

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  }
}
