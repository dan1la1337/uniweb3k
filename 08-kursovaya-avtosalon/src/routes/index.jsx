import { Route, Routes } from 'react-router-dom'
import Layout from 'components/layout/Layout'
import ProtectedRoute from './ProtectedRoute'
import HomePage from 'pages/HomePage'
import CatalogPage from 'pages/CatalogPage'
import CarPage from 'pages/CarPage'
import TuningPage from 'pages/TuningPage'
import CartPage from 'pages/CartPage'
import CheckoutPage from 'pages/CheckoutPage'
import LoginPage from 'pages/LoginPage'
import RegisterPage from 'pages/RegisterPage'
import ProfilePage from 'pages/ProfilePage'
import AboutPage from 'pages/AboutPage'
import NotFoundPage from 'pages/NotFoundPage'

// Карта приложения: какой адрес какую страницу показывает.
// Все страницы вложены в Layout, поэтому шапка и подвал у них общие.
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="catalog" element={<CatalogPage />} />
        <Route path="catalog/:carId" element={<CarPage />} />
        <Route path="catalog/:carId/tuning" element={<TuningPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />

        {/* Страницы только для вошедших пользователей */}
        <Route element={<ProtectedRoute />}>
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        {/* Любой другой адрес — страница 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
