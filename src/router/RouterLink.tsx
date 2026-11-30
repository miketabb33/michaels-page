'use client'

import React, { ReactNode } from 'react'
import Link from 'next/link'
import styled from 'styled-components'

const NoStyleLink = styled(Link)`
  text-decoration: none;
  color: ${({ theme }) => theme.staticColor.gray_900};
`

type RouterLinkProps = {
  children: ReactNode
  linkTo: string
  className?: string
}

const RouterLink = ({ className, linkTo, children }: RouterLinkProps) => {
  return (
    <NoStyleLink href={linkTo} className={className}>
      {children}
    </NoStyleLink>
  )
}

export default RouterLink
