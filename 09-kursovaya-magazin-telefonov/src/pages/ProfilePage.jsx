import { useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import { getOrders } from 'api/ordersApi'
import { useApi } from 'hooks/useApi'
import { useAuth } from 'hooks/useAuth'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import OrderCard from 'components/profile/OrderCard'
import Button from 'components/ui/Button'
import Card from 'components/ui/Card'
import Loader from 'components/ui/Loader'
import Message from 'components/ui/Message'
import './ProfilePage.css'

function ProfilePage() {
  useDocumentTitle('Личный кабинет')
  const location = useLocation()
  // После logout пользователь становится гостем, и ProtectedRoute отправляет его на страницу входа
  const { user, token, logout } = useAuth()

  const loadOrders = useCallback(() => getOrders(token), [token])
  const { data: orders, error, isLoading, reload } = useApi(loadOrders)

  // Номер только что созданного заказа передаёт страница оформления
  const createdOrderId = location.state?.createdOrderId

  let ordersContent
  if (isLoading) {
    ordersContent = <Loader text="Загружаем заказы…" />
  } else if (error) {
    ordersContent = (
      <Message type="error" title="Не удалось загрузить заказы" text={error.message}>
        <Button onClick={reload}>Повторить</Button>
      </Message>
    )
  } else if (orders.length === 0) {
    ordersContent = (
      <Message title="Заказов пока нет" text="Оформленные заказы появятся здесь.">
        <Button to="/catalog">Перейти в каталог</Button>
      </Message>
    )
  } else {
    ordersContent = (
      <ul className="profile-page__orders">
        {orders.map((order) => (
          <li key={order.id}>
            <OrderCard order={order} isNew={order.id === createdOrderId} />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="page">
      <h1 className="page__title">Личный кабинет</h1>

      {createdOrderId && (
        <div className="profile-page__success">
          <Message
            type="success"
            title={`Заказ № ${createdOrderId} оформлен`}
            text="Мы позвоним, чтобы подтвердить заказ и время доставки."
          />
        </div>
      )}

      <div className="profile-page__grid">
        <Card title="Профиль">
          <dl className="profile-page__data">
            <dt className="profile-page__term">Имя</dt>
            <dd className="profile-page__value">{user.name}</dd>
            <dt className="profile-page__term">Почта</dt>
            <dd className="profile-page__value">{user.email}</dd>
            <dt className="profile-page__term">Телефон</dt>
            <dd className="profile-page__value">{user.phone}</dd>
          </dl>
          <Button variant="secondary" fullWidth onClick={logout}>
            Выйти
          </Button>
        </Card>

        <section className="profile-page__orders-section">
          <h2 className="profile-page__heading">Мои заказы</h2>
          {ordersContent}
        </section>
      </div>
    </div>
  )
}

export default ProfilePage
