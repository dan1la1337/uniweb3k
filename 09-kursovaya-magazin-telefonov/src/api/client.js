// Общая функция для HTTP-запросов. Все модули из папки api ходят на сервер только через неё.

// Адрес API. В проекте данные лежат в public/api, в реальном проекте здесь был бы адрес сервера.
const BASE_URL = `${import.meta.env.BASE_URL}api`

// Ошибка запроса. Кроме текста хранит HTTP-статус, чтобы интерфейс мог отличить 404 от 500.
export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function getMessageByStatus(status) {
  if (status === 401) return 'Нужно войти в аккаунт.'
  if (status === 404) return 'Данные не найдены.'
  if (status >= 500) return 'Ошибка на сервере. Попробуйте позже.'
  return `Не удалось выполнить запрос (код ${status}).`
}

// Отправляет запрос и возвращает разобранный JSON.
// signal нужен, чтобы отменить запрос, когда компонент уже убран со страницы.
export async function request(path, options = {}) {
  let response

  try {
    response = await fetch(`${BASE_URL}${path}`, options)
  } catch (error) {
    // Отмену запроса передаём дальше как есть: это не ошибка сети
    if (error.name === 'AbortError') throw error
    throw new ApiError('Нет соединения с сервером. Проверьте подключение к сети.', 0)
  }

  // fetch не считает ответы 404 и 500 ошибкой, поэтому статус проверяем сами
  if (!response.ok) {
    throw new ApiError(getMessageByStatus(response.status), response.status)
  }

  try {
    return await response.json()
  } catch {
    throw new ApiError('Сервер вернул данные в неверном формате.', response.status)
  }
}

// Пауза в миллисекундах. Нужна модулям, которые имитируют ответ сервера.
export function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
