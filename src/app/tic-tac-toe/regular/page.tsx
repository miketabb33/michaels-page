import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../../../components/layouts/NavLayout'
import { TicTacToeProvider } from '../../../components/tic-tac-toe/game/TicTacToeProvider'
import TicTacToeRegular from '../../../components/tic-tac-toe/game/TicTacToeRegular'
import { pageMetadata } from '../../pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Tic Tac Toe',
  description: 'A two person tic tac toe game designed to be played on the same computer.',
  path: '/tic-tac-toe/regular',
})

const TicTacToeRegularPage = () => (
  <NavLayout>
    <TicTacToeProvider>
      <TicTacToeRegular />
    </TicTacToeProvider>
  </NavLayout>
)

export default TicTacToeRegularPage
