import AuthProvider from 'store/AuthProvider'
import CartProvider from 'store/CartProvider'
import AppRoutes from 'routes'

// Корневой компонент: подключает общие данные (авторизация, корзина) и маршруты
function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppRoutes />
      </CartProvider>
    </AuthProvider>
  )
}

export default App
