import { normalizePathname } from '../../../src/router/useRouter'

describe('Normalize Pathname', () => {
  it('should keep the root path as a single slash', () => {
    expect(normalizePathname('/')).toEqual('/')
  })

  it('should strip the trailing slash that trailingSlash routing adds', () => {
    expect(normalizePathname('/about-me/')).toEqual('/about-me')
  })

  it('should leave a path without a trailing slash untouched', () => {
    expect(normalizePathname('/about-me')).toEqual('/about-me')
  })

  it('should strip the trailing slash from a nested path', () => {
    expect(normalizePathname('/tic-tac-toe/regular/')).toEqual('/tic-tac-toe/regular')
  })
})
