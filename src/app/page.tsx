import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../components/layouts/NavLayout'
import Home from '../components/home/Home'
import { loadArticleManifest } from './articleManifest'
import { pageMetadata } from './pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Freelance Software Engineer',
  description:
    'Michael Tabb, freelance software engineer based in Southern NH. Reliable production software, built fast, for founders and small teams.',
  path: '/',
})

const HomePage = async () => {
  const articles = await loadArticleManifest()

  return (
    <NavLayout>
      <Home articles={articles} />
    </NavLayout>
  )
}

export default HomePage
