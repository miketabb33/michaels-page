import { act, renderHook, waitFor } from '@testing-library/react'
import { ChangeEvent } from 'react'
import { useContactForm } from '../../../../src/components/contact/ContactForm'
import { sendContactMessage } from '../../../../src/network/contactClient'

jest.mock('../../../../src/network/contactClient')

const SEND_CONTACT_MESSAGE = sendContactMessage as jest.Mock

beforeEach(jest.clearAllMocks)

describe('Use Contact Form', () => {
  const fillOutForm = (result: ReturnType<typeof useContactForm>) => {
    act(() => result.nameInput.bind.onChange({ target: { value: 'NAME' } } as ChangeEvent<HTMLInputElement>))
    act(() => result.emailInput.bind.onChange({ target: { value: 'EMAIL' } } as ChangeEvent<HTMLInputElement>))
    act(() => result.messageInput.bind.onChange({ target: { value: 'MESSAGE' } } as ChangeEvent<HTMLTextAreaElement>))
  }

  it('should NOT submit when fields are missing', () => {
    const { result } = renderHook(() => useContactForm())
    act(() => result.current.onSubmit())
    expect(SEND_CONTACT_MESSAGE).not.toHaveBeenCalled()
  })

  it('should set status to success and clear fields when the message sends', async () => {
    SEND_CONTACT_MESSAGE.mockResolvedValueOnce(true)
    const { result } = renderHook(() => useContactForm())
    fillOutForm(result.current)

    act(() => result.current.onSubmit())
    expect(result.current.status).toEqual('sending')
    expect(SEND_CONTACT_MESSAGE).toHaveBeenCalledWith({ name: 'NAME', email: 'EMAIL', message: 'MESSAGE' })

    await waitFor(() => expect(result.current.status).toEqual('success'))
    expect(result.current.nameInput.value).toEqual('')
    expect(result.current.emailInput.value).toEqual('')
    expect(result.current.messageInput.value).toEqual('')
  })

  it('should set status to error when the message fails to send', async () => {
    SEND_CONTACT_MESSAGE.mockResolvedValueOnce(false)
    const { result } = renderHook(() => useContactForm())
    fillOutForm(result.current)

    act(() => result.current.onSubmit())
    await waitFor(() => expect(result.current.status).toEqual('error'))
  })

  it('should fake success without sending when the honeypot field is filled', () => {
    const { result } = renderHook(() => useContactForm())
    fillOutForm(result.current)
    act(() => result.current.honeypot.onChange({ target: { value: 'BOT_VALUE' } } as ChangeEvent<HTMLInputElement>))

    act(() => result.current.onSubmit())

    expect(SEND_CONTACT_MESSAGE).not.toHaveBeenCalled()
    expect(result.current.status).toEqual('success')
    expect(result.current.nameInput.value).toEqual('')
    expect(result.current.emailInput.value).toEqual('')
    expect(result.current.messageInput.value).toEqual('')
    expect(result.current.honeypot.value).toEqual('')
  })
})
