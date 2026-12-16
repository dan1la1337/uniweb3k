// Фильтрация и сортировка каталога
import { getMinPrice } from './phone'

const sorters = {
  'price-asc': (a, b) => getMinPrice(a) - getMinPrice(b),
  'price-desc': (a, b) => getMinPrice(b) - getMinPrice(a),
  rating: (a, b) => b.rating - a.rating,
}

// Возвращает новый массив телефонов, подходящих под фильтры. Исходный массив не меняется.
export function filterPhones(phones, filters) {
  const search = filters.search.trim().toLowerCase()
  const minPrice = Number(filters.minPrice)
  const maxPrice = Number(filters.maxPrice)
  const memory = Number(filters.memory)

  const result = phones.filter((phone) => {
    const title = `${phone.brand} ${phone.model}`.toLowerCase()
    // Телефон подходит по цене, если в диапазон попадает хотя бы одна версия памяти
    const prices = phone.memory.map((variant) => variant.price)

    if (search && !title.includes(search)) return false
    if (filters.brand && phone.brand !== filters.brand) return false
    if (filters.os && phone.os !== filters.os) return false
    if (minPrice && !prices.some((price) => price >= minPrice)) return false
    if (maxPrice && !prices.some((price) => price <= maxPrice)) return false
    if (memory && !phone.memory.some((variant) => variant.gb === memory)) return false
    return true
  })

  const sorter = sorters[filters.sort]
  return sorter ? result.sort(sorter) : result
}

// Список марок без повторов, по алфавиту без учёта регистра
export function getBrands(phones) {
  return [...new Set(phones.map((phone) => phone.brand))].sort((a, b) => a.localeCompare(b))
}

// Все объёмы памяти, которые есть в каталоге, по возрастанию
export function getMemoryOptions(phones) {
  const sizes = phones.flatMap((phone) => phone.memory.map((variant) => variant.gb))
  return [...new Set(sizes)].sort((a, b) => a - b)
}

// Популярные телефоны для главной: самые высокие оценки
export function getPopular(phones, count) {
  return [...phones].sort((a, b) => b.rating - a.rating).slice(0, count)
}
