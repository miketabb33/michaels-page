import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../../../components/layouts/NavLayout'
import { TicTacToeProvider } from '../../../components/tic-tac-toe/game/TicTacToeProvider'
import TicTacToeTimed from '../../../components/tic-tac-toe/game/TicTacToeTimed'
import { pageMetadata } from '../../pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Tic Tac Toe',
  description: 'A two person timed tic tac toe game designed to be played on the same computer.',
  path: '/tic-tac-toe/timed',
})

const TicTacToeTimedPage = () => (
  <NavLayout>
    <TicTacToeProvider>
      <TicTacToeTimed />
    </TicTacToeProvider>
  </NavLayout>
)

export default TicTacToeTimedPage
