'use client'

import React, { ChangeEvent, useState } from 'react'
import styled from 'styled-components'

const TextareaWrapper = styled.textarea`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.small} ${({ theme }) => theme.spacing.medium};
  border-radius: 0.8rem;
  border: 1px solid ${({ theme }) => theme.color.secondaryDark};
  background: ${({ theme }) => theme.color.splash};
  color: ${({ theme }) => theme.color.text};
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1.5rem;
  line-height: 1.5;
  resize: vertical;
  transition: border-color 0.15s;

  &::placeholder {
    color: ${({ theme }) => theme.color.text};
    opacity: 0.4;
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.color.primary};
  }
`

export type ExternalTextareaProps = {
  value: string
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void
  placeholder?: string
  maxLength?: number
  rows?: number
}

const Textarea = ({ value, placeholder, onChange, maxLength, rows = 6 }: ExternalTextareaProps) => {
  return (
    <TextareaWrapper value={value} placeholder={placeholder} onChange={onChange} maxLength={maxLength} rows={rows} />
  )
}

type UseWithTextarea = {
  placeholder?: string
  maxLength?: number
  validationOnChange?: (e: ChangeEvent<HTMLTextAreaElement>) => boolean
  onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void
}

type UseWithTextareaReturn = {
  bind: ExternalTextareaProps
  value: string
  clear: () => void
}

export const useWithTextarea = ({
  placeholder = '',
  maxLength,
  validationOnChange = () => true,
  onChange = () => {},
}: UseWithTextarea): UseWithTextareaReturn => {
  const [value, setValue] = useState('')

  const onTextareaChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const isValid = validationOnChange(e)
    if (isValid) {
      onChange(e)
      setValue(e.target.value)
    }
  }

  return {
    bind: {
      placeholder,
      onChange: onTextareaChange,
      maxLength,
      value,
    },
    value,
    clear: () => setValue(''),
  }
}

export default Textarea
