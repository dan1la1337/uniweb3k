import { useEffect, useState } from 'react'
import { getCars } from 'api/carsApi'

// Загружает список автомобилей и возвращает три состояния: данные, загрузка, ошибка
export function useCars() {
  const [cars, setCars] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getCars()
      .then((data) => setCars(data))
      .catch(() => setError('Не удалось загрузить автомобили. Обновите страницу.'))
      .finally(() => setIsLoading(false))
  }, [])

  return { cars, isLoading, error }
}
