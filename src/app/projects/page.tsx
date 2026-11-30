import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../../components/layouts/NavLayout'
import Projects from '../../components/projects/Projects'
import { pageMetadata } from '../pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Projects',
  description: 'Projects built by Michael Tabb — professional work, side projects, and games.',
  path: '/projects',
})

const ProjectsPage = () => (
  <NavLayout>
    <Projects />
  </NavLayout>
)

export default ProjectsPage
