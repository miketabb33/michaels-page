import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../../components/layouts/NavLayout'
import TicTacToeMenu from '../../components/tic-tac-toe/TicTacToeMenu'
import { pageMetadata } from '../pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Tic Tac Toe Menu',
  description: 'A menu of tic tac toe games.',
  path: '/tic-tac-toe',
})

const TicTacToeMenuPage = () => (
  <NavLayout>
    <TicTacToeMenu />
  </NavLayout>
)

export default TicTacToeMenuPage
