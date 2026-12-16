import { CartContext } from './CartContext'
import { useLocalStorage } from 'hooks/useLocalStorage'
import { STORAGE_KEYS } from 'utils/storage'

function CartProvider({ children }) {
  // Корзина хранится в localStorage, поэтому не пропадает после перезагрузки страницы
  const [items, setItems] = useLocalStorage(STORAGE_KEYS.cart, [])

  function addItem(item) {
    setItems((current) => [...current, item])
  }

  function removeItem(itemId) {
    setItems((current) => current.filter((item) => item.id !== itemId))
  }

  function clearCart() {
    setItems([])
  }

  const total = items.reduce((sum, item) => sum + item.total, 0)

  const value = { items, total, addItem, removeItem, clearCart }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
