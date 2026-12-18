// Проверка формы заявки. Возвращает объект ошибок: { name: 'текст ошибки' }.
// Если ошибок нет, объект пустой.
export function validateRequest(values) {
  const errors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Введите имя'
  }

  // В номере считаем только цифры: +7 (900) 000-00-00 -> 79000000000
  const digits = values.phone.replace(/\D/g, '')
  if (digits.length !== 11) {
    errors.phone = 'Введите телефон из 11 цифр'
  }

  return errors
}
