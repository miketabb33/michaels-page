import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../components/layouts/NavLayout'
import Home from '../components/home/Home'
import { loadArticleManifest } from './articleManifest'
import { pageMetadata } from './pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Home',
  description:
    'Michael Tabb — Senior Software Engineer based in Boston, MA. Building software with AI-driven iteration. Writing about engineering, productivity, and craft.',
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
