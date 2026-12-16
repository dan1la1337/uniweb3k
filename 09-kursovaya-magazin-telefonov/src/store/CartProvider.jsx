import { CartContext } from './CartContext'
import { useLocalStorage } from 'hooks/useLocalStorage'
import { STORAGE_KEYS } from 'utils/storage'

const MAX_QUANTITY = 10

function CartProvider({ children }) {
  // Корзина хранится в localStorage, поэтому не пропадает после перезагрузки страницы
  const [items, setItems] = useLocalStorage(STORAGE_KEYS.cart, [])

  // Такая же позиция (модель, цвет, память) уже есть — увеличиваем количество
  function addItem(newItem) {
    setItems((current) => {
      const existing = current.find((item) => item.id === newItem.id)
      if (!existing) return [...current, newItem]
      return current.map((item) =>
        item.id === newItem.id
          ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
          : item,
      )
    })
  }

  // Количество от 1 до MAX_QUANTITY: для удаления есть отдельная кнопка
  function changeQuantity(itemId, delta) {
    setItems((current) =>
      current.map((item) => {
        if (item.id !== itemId) return item
        const quantity = Math.min(Math.max(item.quantity + delta, 1), MAX_QUANTITY)
        return { ...item, quantity }
      }),
    )
  }

  function removeItem(itemId) {
    setItems((current) => current.filter((item) => item.id !== itemId))
  }

  function clearCart() {
    setItems([])
  }

  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const value = {
    items,
    count,
    total,
    maxQuantity: MAX_QUANTITY,
    addItem,
    changeQuantity,
    removeItem,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
