// Имитация сервера заказов: заказы хранятся в localStorage
import { ApiError, delay } from './client'
import { findUserByToken } from './authApi'
import { STORAGE_KEYS, readStorage, writeStorage } from 'utils/storage'

const RESPONSE_DELAY = 500

export async function createOrder(token, { items, customer, total }) {
  await delay(RESPONSE_DELAY)
  const user = findUserByToken(token)

  if (!items || items.length === 0) {
    throw new ApiError('В заказе нет товаров.', 400)
  }

  const order = {
    id: Date.now(),
    userId: user.id,
    createdAt: new Date().toISOString(),
    status: 'Принят, ожидает сборки',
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
