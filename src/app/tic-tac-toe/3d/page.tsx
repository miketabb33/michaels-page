import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../../../components/layouts/NavLayout'
import { TicTacToeProvider } from '../../../components/tic-tac-toe/game/TicTacToeProvider'
import TicTacToe3d from '../../../components/tic-tac-toe/game/TicTacToe3d'
import { pageMetadata } from '../../pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Tic Tac Toe',
  description: 'A two person 3D timed tic tac toe game designed to be played on the same computer.',
  path: '/tic-tac-toe/3d',
})

const TicTacToe3dPage = () => (
  <NavLayout>
    <TicTacToeProvider>
      <TicTacToe3d />
    </TicTacToeProvider>
  </NavLayout>
)

export default TicTacToe3dPage
