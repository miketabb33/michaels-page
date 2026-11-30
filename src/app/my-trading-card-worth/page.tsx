import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../../components/layouts/NavLayout'
import TcgValorView from './TcgValorView'
import { pageMetadata } from '../pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'TCG Valor',
  description:
    'TCG Valor, a full stack app that tracks your Pokemon card collection and monitors market prices in real time.',
  path: '/my-trading-card-worth',
})

const TcgValorPage = () => (
  <NavLayout>
    <TcgValorView />
  </NavLayout>
)

export default TcgValorPage
