import { ApiError, request } from './client'

// Кэш каталога: главная, каталог, страница телефона и сравнение используют один ответ сервера
let phonesCache = null

export async function getPhones(signal) {
  if (phonesCache) return phonesCache

  const phones = await request('/phones.json', { signal })
  if (!Array.isArray(phones)) {
    throw new ApiError('Сервер вернул данные в неверном формате.', 200)
  }

  phonesCache = phones
  return phones
}

export async function getPhoneById(id, signal) {
  const phones = await getPhones(signal)
  const phone = phones.find((item) => item.id === Number(id))

  if (!phone) {
    throw new ApiError('Телефон не найден.', 404)
  }
  return phone
}
