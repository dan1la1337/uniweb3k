// Расчёты по одному телефону: цена по объёму памяти, выбранный цвет, позиция корзины

// Самая низкая цена — цена версии с минимальной памятью
export function getMinPrice(phone) {
  return Math.min(...phone.memory.map((variant) => variant.price))
}

// Цена зависит только от объёма памяти: ищем вариант с нужным объёмом
export function getPrice(phone, gb) {
  const variant = phone.memory.find((item) => item.gb === gb) ?? phone.memory[0]
  return variant.price
}

// Выбранный цвет, а если id не подходит этому телефону — первый цвет
export function getColor(phone, colorId) {
  return phone.colors.find((color) => color.id === colorId) ?? phone.colors[0]
}

// Выбранный объём памяти, а если такого нет — минимальный
export function getMemory(phone, gb) {
  return phone.memory.some((item) => item.gb === gb) ? gb : phone.memory[0].gb
}

// Позиция корзины: одна и та же модель в разном цвете или с разной памятью — разные позиции
export function buildCartItem(phone, color, gb) {
  return {
    id: `${phone.id}-${color.id}-${gb}`,
    phoneId: phone.id,
    brand: phone.brand,
    model: phone.model,
    os: phone.os,
    colorName: color.name,
    colorHex: color.hex,
    memory: gb,
    price: getPrice(phone, gb),
    quantity: 1,
  }
}
