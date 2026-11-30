import React from 'react'
import type { Metadata } from 'next'
import LandingView from './LandingView'
import { pageMetadata } from '../pageMetadata'
import { SITE_DESCRIPTION } from '../siteMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Landing',
  description: SITE_DESCRIPTION,
  path: '/landing',
})

const LandingPage = () => <LandingView />

export default LandingPage
