// Правила проверки форм. Каждая функция validate* получает значения полей
// и возвращает объект ошибок: ключ — имя поля, значение — текст ошибки.

const namePattern = /^[a-zA-Zа-яА-ЯёЁ\s-]+$/
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function checkName(value) {
  if (!value.trim()) return 'Введите имя'
  if (!namePattern.test(value.trim())) return 'Имя может содержать только буквы, пробел и дефис'
  return ''
}

function checkEmail(value) {
  if (!value.trim()) return 'Введите email'
  if (!emailPattern.test(value.trim())) return 'Email должен быть вида name@example.ru'
  return ''
}

// Российский номер: 11 цифр, первая 7 или 8. Скобки, пробелы и дефисы допускаются.
function checkPhone(value) {
  const digits = value.replace(/\D/g, '')
  if (!digits) return 'Введите телефон'
  if (digits.length !== 11 || !['7', '8'].includes(digits[0])) {
    return 'Телефон должен быть вида +7 900 000-00-00'
  }
  return ''
}

function checkPassword(value) {
  if (value.length < 8) return 'Пароль должен быть не короче 8 символов'
  if (!/\d/.test(value) || !/[a-zA-Zа-яА-ЯёЁ]/.test(value)) {
    return 'Пароль должен содержать буквы и цифры'
  }
  return ''
}

// Оставляет в объекте только поля, в которых есть ошибка
function onlyErrors(errors) {
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message))
}

export function validateLogin(values) {
  return onlyErrors({
    email: checkEmail(values.email),
    password: values.password ? '' : 'Введите пароль',
  })
}

export function validateRegister(values) {
  return onlyErrors({
    name: checkName(values.name),
    email: checkEmail(values.email),
    phone: checkPhone(values.phone),
    password: checkPassword(values.password),
    passwordRepeat: values.passwordRepeat === values.password ? '' : 'Пароли не совпадают',
    agree: values.agree ? '' : 'Нужно согласие на обработку данных',
  })
}

export function validateCheckout(values) {
  const needAddress = values.delivery === 'delivery'

  return onlyErrors({
    name: checkName(values.name),
    phone: checkPhone(values.phone),
    email: checkEmail(values.email),
    address:
      needAddress && values.address.trim().length < 10
        ? 'Укажите адрес доставки: город, улицу и дом'
        : '',
    agree: values.agree ? '' : 'Подтвердите согласие с условиями',
  })
}

export function validateTestDrive(values) {
  // Сегодняшняя дата в формате ГГГГ-ММ-ДД, как у поля type="date"
  const today = new Date().toISOString().slice(0, 10)
  let dateError = ''
  if (!values.date) dateError = 'Выберите дату'
  else if (values.date < today) dateError = 'Дата не может быть в прошлом'

  return onlyErrors({
    name: checkName(values.name),
    phone: checkPhone(values.phone),
    date: dateError,
  })
}
