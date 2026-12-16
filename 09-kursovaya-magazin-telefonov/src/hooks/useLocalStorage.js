import { useEffect, useState } from 'react'
import { readStorage, writeStorage } from 'utils/storage'

// Состояние, которое сохраняется в localStorage и восстанавливается после перезагрузки страницы
export function useLocalStorage(key, initialValue) {
  // Функция в useState выполняется один раз, при первом рендере
  const [value, setValue] = useState(() => readStorage(key, initialValue))

  useEffect(() => {
    writeStorage(key, value)
  }, [key, value])

  return [value, setValue]
}
