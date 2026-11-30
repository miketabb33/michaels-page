'use client'

import React from 'react'
import Input, { useWithInput } from '../../components/m-blocks/Input'

const LandingView = () => {
  const input = useWithInput({})
  return <Input {...input.bind} />
}

export default LandingView
