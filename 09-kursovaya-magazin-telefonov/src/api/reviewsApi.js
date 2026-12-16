// Отзывы. Начальные отзывы лежат в public/api/reviews.json,
// новые отзывы покупателей имитируемый сервер хранит в localStorage.
import { ApiError, delay, request } from './client'
import { STORAGE_KEYS, readStorage, writeStorage } from 'utils/storage'

const RESPONSE_DELAY = 500

// Отзывы о телефоне, новые сверху
export async function getReviews(phoneId, signal) {
  const initial = await request('/reviews.json', { signal })
  if (!Array.isArray(initial)) {
    throw new ApiError('Сервер вернул данные в неверном формате.', 200)
  }

  const added = readStorage(STORAGE_KEYS.reviews, [])
  return [...added, ...initial]
    .filter((review) => review.phoneId === Number(phoneId))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function addReview(phoneId, { name, rating, text }) {
  await delay(RESPONSE_DELAY)

  const review = {
    id: Date.now(),
    phoneId: Number(phoneId),
    name: name.trim(),
    rating: Number(rating),
    text: text.trim(),
    createdAt: new Date().toISOString(),
  }

  const reviews = readStorage(STORAGE_KEYS.reviews, [])
  writeStorage(STORAGE_KEYS.reviews, [review, ...reviews])
  return review
}
