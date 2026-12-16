import { ApiError, request } from './client'

// Категории тюнинга вместе с опциями
export async function getTuningCategories(signal) {
  const categories = await request('/tuning.json', { signal })

  if (!Array.isArray(categories)) {
    throw new ApiError('Сервер вернул данные в неверном формате.', 200)
  }
  return categories
}
