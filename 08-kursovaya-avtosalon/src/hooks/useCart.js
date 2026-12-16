import { useContext } from 'react'
import { CartContext } from 'store/CartContext'

// Доступ к корзине из любого компонента
export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart можно вызывать только внутри CartProvider')
  return context
}
