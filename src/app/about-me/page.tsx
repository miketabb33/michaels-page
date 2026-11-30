import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../../components/layouts/NavLayout'
import ProfileAndContentLayout from '../../components/layouts/ProvileAndContentLayout'
import {
  IndustryKnowledgeHome,
  TechnicalExpertiseHome,
  WhatIDoHome,
  WhatIValueHome,
} from '../../components/home/HomeSections'
import { pageMetadata } from '../pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'Senior Software Engineer based in Boston, MA. I build software with AI-driven iteration across Rails, Vue, React, TypeScript, C#, and Swift.',
  path: '/about-me',
})

const AboutMePage = () => (
  <NavLayout>
    <ProfileAndContentLayout>
      <WhatIDoHome />
      <IndustryKnowledgeHome />
      <TechnicalExpertiseHome />
      <WhatIValueHome />
    </ProfileAndContentLayout>
  </NavLayout>
)

export default AboutMePage
