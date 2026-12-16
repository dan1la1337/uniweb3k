// Фильтрация и сортировка каталога

const sorters = {
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'power-desc': (a, b) => b.power - a.power,
}

// Возвращает новый массив автомобилей, подходящих под фильтры. Исходный массив не меняется.
export function filterCars(cars, filters) {
  const search = filters.search.trim().toLowerCase()
  const maxPrice = Number(filters.maxPrice)

  const result = cars.filter((car) => {
    const title = `${car.brand} ${car.model}`.toLowerCase()

    if (search && !title.includes(search)) return false
    if (filters.brand && car.brand !== filters.brand) return false
    if (filters.body && car.bodyType !== filters.body) return false
    if (maxPrice && car.price > maxPrice) return false
    if (filters.inStock === '1' && !car.inStock) return false
    return true
  })

  const sorter = sorters[filters.sort]
  return sorter ? result.sort(sorter) : result
}

// Список марок без повторов, по алфавиту
export function getBrands(cars) {
  return [...new Set(cars.map((car) => car.brand))].sort()
}
