import AuthProvider from 'store/AuthProvider'
import CartProvider from 'store/CartProvider'
import CompareProvider from 'store/CompareProvider'
import AppRoutes from 'routes'

// Корневой компонент: подключает общие данные (вход, корзина, сравнение) и маршруты
function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <CompareProvider>
          <AppRoutes />
        </CompareProvider>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
