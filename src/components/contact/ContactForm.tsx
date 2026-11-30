'use client'

import React, { useState } from 'react'
import styled from 'styled-components'
import Input, { useWithInput } from '../m-blocks/Input'
import Textarea, { useWithTextarea } from '../m-blocks/Textarea'
import Button from '../m-blocks/Button'
import { sendContactMessage } from '../../network/contactClient'

const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  max-width: 48rem;
`

const StatusMessage = styled.p<{ $isError?: boolean }>`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.3rem;
  color: ${({ theme, $isError }) => ($isError ? theme.staticColor.red_600 : theme.color.accent)};
`

const ContactForm = () => {
  const { nameInput, emailInput, messageInput, status, onSubmit } = useContactForm()

  return (
    <Form>
      <Input {...nameInput.bind} />
      <Input {...emailInput.bind} />
      <Textarea {...messageInput.bind} />
      <Button onClick={onSubmit}>{status === 'sending' ? 'Sending...' : 'Send Message'}</Button>
      {status === 'success' && <StatusMessage>Thanks for reaching out — I&apos;ll get back to you soon.</StatusMessage>}
      {status === 'error' && <StatusMessage $isError>Something went wrong. Please try again.</StatusMessage>}
    </Form>
  )
}

type Status = 'idle' | 'sending' | 'success' | 'error'

export const useContactForm = () => {
  const [status, setStatus] = useState<Status>('idle')
  const nameInput = useWithInput({ placeholder: 'Name' })
  const emailInput = useWithInput({ placeholder: 'Email' })
  const messageInput = useWithTextarea({ placeholder: 'Message' })

  const onSubmit = () => {
    if (!nameInput.value || !emailInput.value || !messageInput.value) return
    setStatus('sending')
    sendContactMessage({ name: nameInput.value, email: emailInput.value, message: messageInput.value })
      .then((success) => {
        if (!success) throw new Error('Failed to send contact message')
        setStatus('success')
        nameInput.clear()
        emailInput.clear()
        messageInput.clear()
      })
      .catch(() => setStatus('error'))
  }

  return { nameInput, emailInput, messageInput, status, onSubmit }
}

export default ContactForm
