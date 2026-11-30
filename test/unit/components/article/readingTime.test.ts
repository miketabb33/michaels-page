import { readingTimeInMinutes } from '../../../../src/components/article/readingTime'
import { ARTICLE_BODY_MOCK_1, ARTICLE_BODY_MOCK_2 } from '../../__MOCKS__/articleBody.mock'

describe('Reading Time In Minutes', () => {
  it('should return null when there is no article body', () => {
    expect(readingTimeInMinutes(null)).toBeNull()
  })

  it('should return null for an empty article body', () => {
    expect(readingTimeInMinutes('')).toBeNull()
  })

  it('should round down to zero minutes for a very short article', () => {
    expect(readingTimeInMinutes('a short sentence')).toEqual(0)
  })

  it('should return one minute for roughly a minute of reading', () => {
    expect(readingTimeInMinutes('a'.repeat(1330))).toEqual(1)
  })

  it('should scale with the length of the article', () => {
    expect(readingTimeInMinutes('a'.repeat(13300))).toEqual(10)
  })

  it('should return the reading time for a real article body', () => {
    expect(readingTimeInMinutes(ARTICLE_BODY_MOCK_1)).toEqual(3)
  })

  it('should return the reading time for a longer real article body', () => {
    expect(readingTimeInMinutes(ARTICLE_BODY_MOCK_2)).toEqual(6)
  })
})
