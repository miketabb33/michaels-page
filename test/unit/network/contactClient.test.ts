import { sendContactMessage } from '../../../src/network/contactClient'

const FETCH_MOCK = jest.fn()
global.fetch = FETCH_MOCK

beforeEach(jest.clearAllMocks)

describe('Send Contact Message', () => {
  const MESSAGE = { name: 'NAME', email: 'EMAIL', message: 'MESSAGE' }

  it('should call fetch with the web3forms endpoint and message body', async () => {
    FETCH_MOCK.mockReturnValueOnce({ json: () => ({ success: true }) })
    await sendContactMessage(MESSAGE)

    expect(FETCH_MOCK).toHaveBeenCalledWith('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: '00b0ff43-ddde-4fb8-a03e-6071116dcaa8', ...MESSAGE }),
    })
  })

  it('should return true when the request succeeds', async () => {
    FETCH_MOCK.mockReturnValueOnce({ json: () => ({ success: true }) })
    const result = await sendContactMessage(MESSAGE)
    expect(result).toEqual(true)
  })

  it('should return false when the request fails', async () => {
    FETCH_MOCK.mockReturnValueOnce({ json: () => ({ success: false }) })
    const result = await sendContactMessage(MESSAGE)
    expect(result).toEqual(false)
  })
})
