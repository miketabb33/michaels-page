const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const WEB3FORMS_ACCESS_KEY = '00b0ff43-ddde-4fb8-a03e-6071116dcaa8'

export type ContactMessage = {
  name: string
  email: string
  message: string
}

type Web3FormsResponse = {
  success: boolean
}

export const sendContactMessage = async (contactMessage: ContactMessage): Promise<boolean> => {
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, ...contactMessage }),
  })
  const result = (await response.json()) as Web3FormsResponse
  return result.success === true
}
