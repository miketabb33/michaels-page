const AVG_WORD_SIZE = 4.7
const AVG_WORDS_READ_PER_MINUTE = 283

export const readingTimeInMinutes = (articleBody: string | null): number | null => {
  if (!articleBody) return null

  const characterCount = articleBody.length
  const amountOfWords = Math.round(characterCount / AVG_WORD_SIZE)

  return Math.round(amountOfWords / AVG_WORDS_READ_PER_MINUTE)
}
