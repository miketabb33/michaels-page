'use client'

import React from 'react'
import dynamic from 'next/dynamic'
import styled from 'styled-components'
import { TOP_NAV_HEIGHT } from '../../components/navigation/TopNav'

const PongBoard = dynamic(() => import('../../components/pong/PongBoard'), { ssr: false })

const Container = styled.div`
  height: calc(100vh - ${TOP_NAV_HEIGHT});
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

const PongView = () => (
  <Container>
    <PongBoard />
  </Container>
)

export default PongView
