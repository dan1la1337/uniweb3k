// 3900000 -> «3 900 000 ₽»
export function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽'
}
