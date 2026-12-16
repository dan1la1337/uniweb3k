// Расчёты для конфигуратора тюнинга. Чистые функции: получают данные и возвращают результат.

// Опция подходит автомобилю, если у неё нет ограничения по типу кузова или кузов есть в списке
export function isOptionAvailable(option, bodyType) {
  return !option.bodyTypes || option.bodyTypes.includes(bodyType)
}

// Начальный выбор: в категориях с одним вариантом отмечена заводская опция
export function getDefaultOptionIds(categories) {
  return categories
    .filter((category) => category.type === 'single')
    .map((category) => category.options.find((option) => option.isDefault).id)
}

// Возвращает новый список выбранных опций после клика по опции.
// single — в категории всегда выбрана ровно одна опция, multiple — опция включается и выключается.
export function toggleOption(selectedIds, category, optionId) {
  if (category.type === 'single') {
    const categoryIds = category.options.map((option) => option.id)
    return [...selectedIds.filter((id) => !categoryIds.includes(id)), optionId]
  }

  return selectedIds.includes(optionId)
    ? selectedIds.filter((id) => id !== optionId)
    : [...selectedIds, optionId]
}

// Выбранные платные опции одним списком. Заводские варианты в список не попадают.
export function getSelectedOptions(categories, selectedIds) {
  return categories.flatMap((category) =>
    category.options
      .filter((option) => selectedIds.includes(option.id) && !option.isDefault)
      .map((option) => ({ ...option, categoryTitle: category.title })),
  )
}

export function calcTuningPrice(options) {
  return options.reduce((sum, option) => sum + option.price, 0)
}

// Мощность после тюнинга: проценты прироста от всех опций складываются
export function calcPower(basePower, options) {
  const gain = options.reduce((sum, option) => sum + (option.powerGain ?? 0), 0)
  return Math.round(basePower * (1 + gain / 100))
}

// Настройки рисунка автомобиля: заводской цвет плюс изменения от выбранных опций
export function buildPreview(car, options) {
  return options.reduce((preview, option) => ({ ...preview, ...option.preview }), {
    color: car.color,
  })
}

// Собирает позицию корзины из автомобиля и выбранных опций
export function buildCartItem(car, options) {
  const tuningPrice = calcTuningPrice(options)

  return {
    id: `${car.id}-${Date.now()}`,
    car,
    options,
    preview: buildPreview(car, options),
    power: calcPower(car.power, options),
    tuningPrice,
    total: car.price + tuningPrice,
  }
}
