// Функции, которые приводят данные к виду для показа пользователю

const priceFormatter = new Intl.NumberFormat('ru-RU')
const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

// 84990 → «84 990 ₽»
export function formatPrice(value) {
  return `${priceFormatter.format(value)} ₽`
}

// ISO-строка даты → «14 декабря 2026 г.»
export function formatDate(isoString) {
  return dateFormatter.format(new Date(isoString))
}

// 256 → «256 ГБ», 1024 → «1 ТБ»
export function formatMemory(gb) {
  return gb >= 1024 ? `${gb / 1024} ТБ` : `${gb} ГБ`
}

// Выбирает форму слова по числу: pluralize(2, ['телефон', 'телефона', 'телефонов'])
export function pluralize(count, [one, few, many]) {
  const lastTwo = Math.abs(count) % 100
  const last = lastTwo % 10

  if (lastTwo >= 11 && lastTwo <= 14) return many
  if (last === 1) return one
  if (last >= 2 && last <= 4) return few
  return many
}

export const OS_NAMES = {
  android: 'Android',
  ios: 'iOS',
}

export function getPhoneTitle(phone) {
  return phone.model.startsWith(phone.brand) ? phone.model : `${phone.brand} ${phone.model}`
}

// 6.36 → «6,36″»
export function formatScreen(inches) {
  return `${String(inches).replace('.', ',')}″`
}
