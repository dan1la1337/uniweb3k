import { useEffect, useState } from 'react'

// Загружает данные и хранит три состояния запроса: загрузка, ошибка, готовые данные.
// loadFunction(signal) — функция из папки api, которая возвращает промис с данными.
// Ссылка на функцию должна быть постоянной: функция из модуля или обёрнутая в useCallback,
// иначе запрос будет отправляться при каждом рендере.
export function useApi(loadFunction) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  // Номер попытки. Меняется по кнопке «Повторить» и заново запускает эффект.
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setIsLoading(true)
      setError(null)

      try {
        const result = await loadFunction(controller.signal)
        setData(result)
      } catch (requestError) {
        // Отменённый запрос ошибкой не считаем
        if (requestError.name !== 'AbortError') setError(requestError)
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    load()

    // Очистка: отменяем запрос, если компонент убран или запрос изменился
    return () => controller.abort()
  }, [loadFunction, attempt])

  function reload() {
    setAttempt((current) => current + 1)
  }

  return { data, error, isLoading, reload }
}
