'use client'

import React, { ChangeEvent, useState } from 'react'
import styled from 'styled-components'
import Input, { useWithInput } from '../m-blocks/Input'
import Textarea, { useWithTextarea } from '../m-blocks/Textarea'
import { sendContactMessage } from '../../network/contactClient'

const Card = styled.div`
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.secondaryDark};
  border-radius: 1.4rem;
  padding: 2.8rem;
`

const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
`

const SubmitButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.5rem;
  font-weight: 500;
  padding: 1.1rem 2rem;
  background: ${({ theme }) => theme.color.primary};
  color: ${({ theme }) => theme.color.splash};
  border: none;
  border-radius: 0.8rem;
  cursor: pointer;
  transition: opacity 0.15s;

  &:hover {
    opacity: 0.88;
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`

const StatusMessage = styled.p<{ $isError?: boolean }>`
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.4rem;
  color: ${({ theme, $isError }) => ($isError ? theme.staticColor.red_600 : theme.color.accent)};
  margin: 0;
`

// Honeypot field: real visitors never see or fill this, so any value means a bot submitted the form.
// Named to look like a plausible optional field rather than an obvious trap (e.g. "honeypot", "botcheck").
const HoneypotField = styled.input`
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  opacity: 0;
`

const ContactForm = () => {
  const { nameInput, emailInput, messageInput, honeypot, status, onSubmit } = useContactForm()
  const isSending = status === 'sending'

  return (
    <Card>
      <Form>
        <Input {...nameInput.bind} />
        <Input {...emailInput.bind} />
        <Textarea {...messageInput.bind} />
        <HoneypotField
          type="text"
          name="referral_source"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={honeypot.value}
          onChange={honeypot.onChange}
        />
        <SubmitButton onClick={onSubmit} disabled={isSending}>
          {isSending ? 'Sending...' : 'Send Message'}
        </SubmitButton>
        {status === 'success' && (
          <StatusMessage>Thanks for reaching out. I&apos;ll get back to you soon.</StatusMessage>
        )}
        {status === 'error' && <StatusMessage $isError>Something went wrong. Please try again.</StatusMessage>}
      </Form>
    </Card>
  )
}

type Status = 'idle' | 'sending' | 'success' | 'error'

export const useContactForm = () => {
  const [status, setStatus] = useState<Status>('idle')
  const [honeypotValue, setHoneypotValue] = useState('')
  const nameInput = useWithInput({ placeholder: 'Name' })
  const emailInput = useWithInput({ placeholder: 'Email' })
  const messageInput = useWithTextarea({ placeholder: 'Message' })

  const clearFields = () => {
    nameInput.clear()
    emailInput.clear()
    messageInput.clear()
    setHoneypotValue('')
  }

  const onSubmit = () => {
    if (!nameInput.value || !emailInput.value || !messageInput.value) return

    if (honeypotValue) {
      setStatus('success')
      clearFields()
      return
    }

    setStatus('sending')
    sendContactMessage({ name: nameInput.value, email: emailInput.value, message: messageInput.value })
      .then((success) => {
        if (!success) throw new Error('Failed to send contact message')
        setStatus('success')
        clearFields()
      })
      .catch(() => setStatus('error'))
  }

  const honeypot = {
    value: honeypotValue,
    onChange: (e: ChangeEvent<HTMLInputElement>) => setHoneypotValue(e.target.value),
  }

  return { nameInput, emailInput, messageInput, honeypot, status, onSubmit }
}

export default ContactForm
