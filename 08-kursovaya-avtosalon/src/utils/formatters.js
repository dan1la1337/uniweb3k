// Функции, которые приводят данные к виду для показа пользователю

const priceFormatter = new Intl.NumberFormat('ru-RU')
const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

// 1650000 → «1 650 000 ₽»
export function formatPrice(value) {
  return `${priceFormatter.format(value)} ₽`
}

// ISO-строка даты → «14 декабря 2026 г.»
export function formatDate(isoString) {
  return dateFormatter.format(new Date(isoString))
}

// Выбирает форму слова по числу: pluralize(2, ['автомобиль', 'автомобиля', 'автомобилей'])
export function pluralize(count, [one, few, many]) {
  const lastTwo = Math.abs(count) % 100
  const last = lastTwo % 10

  if (lastTwo >= 11 && lastTwo <= 14) return many
  if (last === 1) return one
  if (last >= 2 && last <= 4) return few
  return many
}

export const BODY_TYPES = {
  sedan: 'Седан',
  hatchback: 'Хэтчбек',
  suv: 'Внедорожник',
  coupe: 'Купе',
}

export function getCarTitle(car) {
  return `${car.brand} ${car.model}`
}
