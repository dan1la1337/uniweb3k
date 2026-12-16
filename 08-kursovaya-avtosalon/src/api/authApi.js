// Имитация сервера авторизации.
// Настоящего сервера у проекта нет, поэтому пользователи и сессии хранятся в localStorage.
// Функции отвечают с задержкой и выбрасывают ApiError с теми же статусами, что вернул бы сервер.
import { ApiError, delay } from './client'
import { STORAGE_KEYS, readStorage, writeStorage } from 'utils/storage'

const RESPONSE_DELAY = 500

// Учебный аккаунт, чтобы можно было войти без регистрации
const demoUser = {
  id: 1,
  name: 'Демо Пользователь',
  email: 'demo@motor-atelier.ru',
  phone: '+7 (900) 000-00-00',
  password: 'demo1234',
}

function readUsers() {
  return readStorage(STORAGE_KEYS.users, [demoUser])
}

// Случайная строка. Настоящий сервер выдал бы подписанный токен (например, JWT).
function createToken() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

// Наружу пароль не отдаём
function toPublicUser(user) {
  return { id: user.id, name: user.name, email: user.email, phone: user.phone }
}

function openSession(user) {
  const token = createToken()
  const sessions = readStorage(STORAGE_KEYS.sessions, {})
  writeStorage(STORAGE_KEYS.sessions, { ...sessions, [token]: user.id })
  return { token, user: toPublicUser(user) }
}

// Находит пользователя по токену. Используется и модулем заказов.
export function findUserByToken(token) {
  const sessions = readStorage(STORAGE_KEYS.sessions, {})
  const user = readUsers().find((item) => item.id === sessions[token])

  if (!user) {
    throw new ApiError('Сессия закончилась. Войдите снова.', 401)
  }
  return user
}

export async function login({ email, password }) {
  await delay(RESPONSE_DELAY)

  const user = readUsers().find((item) => item.email === email.trim().toLowerCase())
  if (!user || user.password !== password) {
    throw new ApiError('Неверный email или пароль.', 401)
  }
  return openSession(user)
}

export async function register({ name, email, phone, password }) {
  await delay(RESPONSE_DELAY)

  const users = readUsers()
  const normalizedEmail = email.trim().toLowerCase()

  if (users.some((item) => item.email === normalizedEmail)) {
    throw new ApiError('Пользователь с таким email уже зарегистрирован.', 409)
  }

  const user = { id: Date.now(), name: name.trim(), email: normalizedEmail, phone, password }
  writeStorage(STORAGE_KEYS.users, [...users, user])
  return openSession(user)
}

export async function getProfile(token) {
  await delay(RESPONSE_DELAY)
  return toPublicUser(findUserByToken(token))
}

export async function logout(token) {
  const sessions = readStorage(STORAGE_KEYS.sessions, {})
  const rest = Object.fromEntries(Object.entries(sessions).filter(([key]) => key !== token))
  writeStorage(STORAGE_KEYS.sessions, rest)
}
