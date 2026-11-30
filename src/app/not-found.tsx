import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../components/layouts/NavLayout'
import NotFoundView from './NotFoundView'
import { pageMetadata } from './pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: '404 Not Found',
  description: 'The page you are looking for can not be found.',
  path: '/404',
})

const NotFound = () => (
  <NavLayout>
    <NotFoundView />
  </NavLayout>
)

export default NotFound
