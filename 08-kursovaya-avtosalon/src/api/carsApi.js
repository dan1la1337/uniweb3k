import { ApiError, request } from './client'

// Кэш списка автомобилей: каталог, главная и страница автомобиля используют один ответ сервера
let carsCache = null

export async function getCars(signal) {
  if (carsCache) return carsCache

  const cars = await request('/cars.json', { signal })
  if (!Array.isArray(cars)) {
    throw new ApiError('Сервер вернул данные в неверном формате.', 200)
  }

  carsCache = cars
  return cars
}

export async function getCarById(id, signal) {
  const cars = await getCars(signal)
  const car = cars.find((item) => item.id === Number(id))

  if (!car) {
    throw new ApiError('Автомобиль не найден.', 404)
  }
  return car
}
