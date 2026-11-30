import { act, renderHook } from '@testing-library/react'
import { useThemeProvider } from '../../../src/context/ThemeContext'
import { applyStoredTheme, themeInitScript } from '../../../src/styles/themeMode'

const toggleAndFlush = async (toggleTheme: () => void) => {
  await act(async () => {
    toggleTheme()
    await Promise.resolve()
  })
}

beforeEach(() => {
  document.documentElement.removeAttribute('data-theme')
  jest.restoreAllMocks()
})

describe('Use Theme Context', () => {
  it('should default to light theme when the document has no theme applied', () => {
    const { result } = renderHook(useThemeProvider)
    expect(result.current.theme).toEqual('light')
  })

  it('should adopt the dark theme already applied to the document', () => {
    document.documentElement.setAttribute('data-theme', 'dark')

    const { result } = renderHook(useThemeProvider)

    expect(result.current.theme).toEqual('dark')
  })

  it('should toggle to dark theme, applying it to the document and storage', async () => {
    const SET_ITEM = jest.spyOn(Storage.prototype, 'setItem')
    const { result } = renderHook(useThemeProvider)

    await toggleAndFlush(result.current.toggleTheme)

    expect(result.current.theme).toEqual('dark')
    expect(document.documentElement.getAttribute('data-theme')).toEqual('dark')
    expect(SET_ITEM).toHaveBeenCalledWith('theme', 'dark')
  })

  it('should toggle back to light theme', async () => {
    document.documentElement.setAttribute('data-theme', 'dark')
    const { result } = renderHook(useThemeProvider)

    await toggleAndFlush(result.current.toggleTheme)

    expect(result.current.theme).toEqual('light')
    expect(document.documentElement.getAttribute('data-theme')).toEqual('light')
  })

  it('should keep the theme for the page view when storage is unavailable', async () => {
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })
    const { result } = renderHook(useThemeProvider)

    await toggleAndFlush(result.current.toggleTheme)

    expect(result.current.theme).toEqual('dark')
    expect(document.documentElement.getAttribute('data-theme')).toEqual('dark')
  })
})

describe('Apply Stored Theme', () => {
  const applyTheme = () => applyStoredTheme('theme', 'data-theme', 'light')

  it('should apply the stored dark theme before paint', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockReturnValue('dark')

    applyTheme()

    expect(document.documentElement.getAttribute('data-theme')).toEqual('dark')
  })

  it('should apply the default theme when nothing is stored', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(null)

    applyTheme()

    expect(document.documentElement.getAttribute('data-theme')).toEqual('light')
  })

  it('should fall back to the default theme when storage is unavailable', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })

    expect(applyTheme).not.toThrow()
    expect(document.documentElement.getAttribute('data-theme')).toEqual('light')
  })

  it('should inline the applier into the init script with the real key and attribute', () => {
    expect(themeInitScript).toContain(applyStoredTheme.toString())
    expect(themeInitScript).toContain("('theme','data-theme','light')")
  })
})
