// Таблица сравнения: строки характеристик и поиск лучшего значения
import { formatMemory, formatPrice, formatScreen, OS_NAMES } from './formatters'
import { getMinPrice } from './phone'

// best: 'max' — лучше большее значение, 'min' — меньшее, без best строка не подсвечивается
export const COMPARE_ROWS = [
  { key: 'price', label: 'Цена от', best: 'min', getValue: getMinPrice, format: formatPrice },
  { key: 'os', label: 'Система', getValue: (phone) => OS_NAMES[phone.os] },
  { key: 'year', label: 'Год выхода', getValue: (phone) => phone.year },
  {
    key: 'screen',
    label: 'Экран',
    best: 'max',
    getValue: (phone) => phone.screen,
    format: formatScreen,
  },
  { key: 'cpu', label: 'Процессор', getValue: (phone) => phone.cpu },
  {
    key: 'camera',
    label: 'Основная камера',
    best: 'max',
    getValue: (phone) => phone.camera,
    format: (value) => `${value} Мп`,
  },
  {
    key: 'battery',
    label: 'Аккумулятор',
    best: 'max',
    getValue: (phone) => phone.battery,
    format: (value) => `${value} мА·ч`,
  },
  {
    key: 'memory',
    label: 'Память',
    getValue: (phone) => phone.memory.map((variant) => formatMemory(variant.gb)).join(', '),
  },
  { key: 'rating', label: 'Оценка', best: 'max', getValue: (phone) => phone.rating },
]

// Лучшее значение в строке. Если сравнивается один телефон, подсвечивать нечего.
export function getBestValue(row, phones) {
  if (!row.best || phones.length < 2) return null

  const values = phones.map(row.getValue)
  const best = row.best === 'max' ? Math.max(...values) : Math.min(...values)
  // Если у всех одинаково, лучшего нет
  return values.every((value) => value === best) ? null : best
}
