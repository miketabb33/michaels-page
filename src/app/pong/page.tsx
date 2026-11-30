import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../../components/layouts/NavLayout'
import PongView from './PongView'
import { pageMetadata } from '../pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Pong',
  description: 'Can you reach the high scores for this take on the classic game "Pong"?',
  path: '/pong',
})

const PongPage = () => (
  <NavLayout>
    <PongView />
  </NavLayout>
)

export default PongPage
