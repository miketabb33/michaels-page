'use client'

import React from 'react'
import styled from 'styled-components'
import H1 from '../components/m-blocks/typography/H1'
import H2 from '../components/m-blocks/typography/H2'

const Container = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

const NotFoundView = () => (
  <Container>
    <H1>404</H1>
    <H2>Page Not Found</H2>
  </Container>
)

export default NotFoundView
