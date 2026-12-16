// Работа с localStorage. Значения хранятся в виде JSON-строк.

export const STORAGE_KEYS = {
  token: 'motor-atelier:token',
  cart: 'motor-atelier:cart',
  users: 'motor-atelier:users',
  sessions: 'motor-atelier:sessions',
  orders: 'motor-atelier:orders',
  testDrives: 'motor-atelier:test-drives',
}

export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    // localStorage недоступен или в нём лежит не JSON
    return fallback
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Хранилище переполнено или запрещено настройками браузера: работаем без сохранения
  }
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(key)
  } catch {
    // Ничего не делаем: удалять нечего
  }
}
