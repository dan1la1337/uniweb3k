// Имитация сервера заказов: заказы и заявки на тест-драйв хранятся в localStorage.
import { ApiError, delay } from './client'
import { findUserByToken } from './authApi'
import { STORAGE_KEYS, readStorage, writeStorage } from 'utils/storage'

const RESPONSE_DELAY = 600

export async function createOrder(token, { items, customer, total }) {
  await delay(RESPONSE_DELAY)
  const user = findUserByToken(token)

  if (!items || items.length === 0) {
    throw new ApiError('В заказе нет автомобилей.', 400)
  }

  const order = {
    id: Date.now(),
    userId: user.id,
    createdAt: new Date().toISOString(),
    status: 'Принят, менеджер свяжется с вами',
    items,
    customer,
    total,
  }

  const orders = readStorage(STORAGE_KEYS.orders, [])
  writeStorage(STORAGE_KEYS.orders, [order, ...orders])
  return order
}

export async function getOrders(token) {
  await delay(RESPONSE_DELAY)
  const user = findUserByToken(token)

  return readStorage(STORAGE_KEYS.orders, []).filter((order) => order.userId === user.id)
}

// Заявку на тест-драйв можно оставить без входа в аккаунт
export async function createTestDrive({ carId, name, phone, date }) {
  await delay(RESPONSE_DELAY)

  const requestItem = { id: Date.now(), carId, name, phone, date }
  const requests = readStorage(STORAGE_KEYS.testDrives, [])
  writeStorage(STORAGE_KEYS.testDrives, [requestItem, ...requests])
  return requestItem
}
