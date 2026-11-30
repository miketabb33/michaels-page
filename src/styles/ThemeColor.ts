const THEME_COLOR_KEYS = [
  'splash',
  'surface',
  'primaryLight',
  'primary',
  'primaryDark',
  'secondaryLight',
  'secondary',
  'secondaryDark',
  'accent',
  'text',
  'hover',
] as const

export type ThemeColorKey = (typeof THEME_COLOR_KEYS)[number]

export type ThemeColor = Record<ThemeColorKey, string>

export const darkThemeColor: ThemeColor = {
  splash: '#13131E',
  surface: '#1A1B2E',
  primaryLight: '#A9C1FA',
  primary: '#7AA2F7',
  primaryDark: '#5D85D4',
  secondaryLight: 'rgba(26, 27, 46, 0.97)',
  secondary: 'rgba(19, 19, 30, 0.88)',
  secondaryDark: 'rgba(255, 255, 255, 0.09)',
  accent: '#FF9E64',
  text: '#C0CAF5',
  hover: 'rgba(122, 162, 247, 0.1)',
}

export const lightThemeColor: ThemeColor = {
  splash: '#EEF2F9',
  surface: '#FFFFFF',
  primaryLight: '#6B8FD4',
  primary: '#3D59A1',
  primaryDark: '#2C4180',
  secondaryLight: 'rgba(255, 255, 255, 0.97)',
  secondary: 'rgba(238, 242, 249, 0.88)',
  secondaryDark: 'rgba(0, 0, 0, 0.09)',
  accent: '#E07B39',
  text: '#1A1B2E',
  hover: 'rgba(61, 89, 161, 0.08)',
}

const customPropertyName = (key: ThemeColorKey) => `--color-${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`

export const themeColorVars: ThemeColor = Object.fromEntries(
  THEME_COLOR_KEYS.map((key) => [key, `var(${customPropertyName(key)})`])
) as ThemeColor

export const themeColorCustomProperties = (color: ThemeColor): string =>
  THEME_COLOR_KEYS.map((key) => `${customPropertyName(key)}: ${color[key]};`).join('\n  ')
