import {
  ArticleMeta,
  fetchArticle,
  fetchArticleManifest,
  findArticleBySlug,
  sortArticlesByNewest,
} from '../../../src/network/articleClient'
import {
  ARTICLES_META_MOCK,
  ARTICLE_META_MOCK,
  ARTICLE_META_MOCK_1,
  ARTICLE_META_MOCK_2,
  ARTICLE_META_MOCK_3,
} from '../__MOCKS__/articleMeta.mock'

const FETCH_MOCK = jest.fn()
global.fetch = FETCH_MOCK

beforeEach(jest.clearAllMocks)

describe('Fetch Article Manifest', () => {
  const TITLE_1 = 'any-title-1'
  const TITLE_2 = 'any-title-2'
  const PATH_1 = 'test/path.md'
  const PATH_2 = 'other/path.md'
  const SLUG_1 = 'any-slug-1'
  const SLUG_2 = 'any-slug-2'

  const json = () => [
    { title: TITLE_1, path: PATH_1, slug: SLUG_1 },
    { title: TITLE_2, path: PATH_2, slug: SLUG_2 },
  ]

  it('should call method with correct params', async () => {
    FETCH_MOCK.mockReturnValueOnce({ json })
    await fetchArticleManifest()
    expect(FETCH_MOCK).toHaveBeenCalledWith(
      'https://raw.githubusercontent.com/miketabb33/michaels-articles/master/manifest.json'
    )
  })

  it('should return an array of articles', async () => {
    FETCH_MOCK.mockReturnValueOnce({ json })
    const results = await fetchArticleManifest()

    expect(results[0].title).toEqual(TITLE_1)
    expect(results[0].path).toEqual(PATH_1)
    expect(results[0].slug).toEqual(SLUG_1)
    expect(results[1].title).toEqual(TITLE_2)
    expect(results[1].path).toEqual(PATH_2)
    expect(results[1].slug).toEqual(SLUG_2)
  })
})

describe('Fetch Article', () => {
  const text = () => 'This is data text'

  it('should call method with correct params', async () => {
    FETCH_MOCK.mockReturnValueOnce({ text })
    await fetchArticle('some-article')
    expect(FETCH_MOCK).toHaveBeenCalledWith(
      'https://raw.githubusercontent.com/miketabb33/michaels-articles/master/articles/some-article'
    )
  })

  it('should return a string', async () => {
    FETCH_MOCK.mockReturnValueOnce({ text })
    const results = await fetchArticle('some-article')
    expect(results).toEqual('This is data text')
  })
})

describe('Find Article By Slug', () => {
  it('should return the article matching the slug', () => {
    expect(findArticleBySlug(ARTICLES_META_MOCK, ARTICLE_META_MOCK_2.slug)).toEqual(ARTICLE_META_MOCK_2)
  })

  it('should return null when no article matches the slug', () => {
    expect(findArticleBySlug(ARTICLES_META_MOCK, 'not-a-slug')).toBeNull()
  })

  it('should return null when there are no articles', () => {
    expect(findArticleBySlug([], ARTICLE_META_MOCK_2.slug)).toBeNull()
  })
})

describe('Sort Articles By Newest', () => {
  const createdOn1: ArticleMeta = { ...ARTICLE_META_MOCK, createdOn: '2021-09-08T23:03:41.000Z' }
  const createdOn2: ArticleMeta = { ...ARTICLE_META_MOCK, createdOn: '2022-10-01T23:03:41.000Z' }
  const createdOn3: ArticleMeta = { ...ARTICLE_META_MOCK, createdOn: '2018-01-22T23:03:41.000Z' }
  const createdOn4: ArticleMeta = { ...ARTICLE_META_MOCK, createdOn: '2023-05-02T23:03:41.000Z' }
  const createdOn5: ArticleMeta = { ...ARTICLE_META_MOCK, createdOn: '2023-11-20T23:03:41.000Z' }

  it('should order articles newest first', () => {
    const sorted = sortArticlesByNewest([createdOn1, createdOn2, createdOn3, createdOn4, createdOn5])

    expect(sorted).toEqual([createdOn5, createdOn4, createdOn2, createdOn1, createdOn3])
  })

  it('should not mutate the articles it was given', () => {
    const articles = [ARTICLE_META_MOCK_1, ARTICLE_META_MOCK_3, ARTICLE_META_MOCK_2]

    sortArticlesByNewest(articles)

    expect(articles.map((article) => article.slug)).toEqual([
      ARTICLE_META_MOCK_1.slug,
      ARTICLE_META_MOCK_3.slug,
      ARTICLE_META_MOCK_2.slug,
    ])
  })
})
