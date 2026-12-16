import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from 'hooks/useAuth'
import Loader from 'components/ui/Loader'

// Защищённый маршрут: вложенные страницы видит только вошедший пользователь.
// Гостя отправляем на страницу входа и запоминаем, куда он шёл.
function ProtectedRoute() {
  const { isAuthenticated, isChecking } = useAuth()
  const location = useLocation()

  // Сохранённый токен ещё проверяется: ждём ответа и никуда не перенаправляем
  if (isChecking) {
    return <Loader text="Проверяем вход…" />
  }

  if (!isAuthenticated) {
    // replace не добавляет страницу в историю браузера
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}

export default ProtectedRoute
