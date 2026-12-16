import OrderLines from 'components/cart/OrderLines'
import { formatDate, formatPrice } from 'utils/formatters'
import './OrderCard.css'

const DELIVERY_NAMES = {
  pickup: 'Самовывоз из магазина',
  courier: 'Курьер',
}

const PAYMENT_NAMES = {
  card: 'картой при получении',
  cash: 'наличными при получении',
}

// Один заказ в личном кабинете
function OrderCard({ order, isNew = false }) {
  const { customer } = order

  return (
    <article className={isNew ? 'order-card order-card--new' : 'order-card'}>
      <div className="order-card__header">
        <h3 className="order-card__title">Заказ № {order.id}</h3>
        <p className="order-card__date">от {formatDate(order.createdAt)}</p>
        <p className="order-card__status">{order.status}</p>
      </div>

      <OrderLines items={order.items} />

      <p className="order-card__text">
        {DELIVERY_NAMES[customer.delivery]}
        {customer.delivery === 'courier' && `: ${customer.address}`}, оплата{' '}
        {PAYMENT_NAMES[customer.payment]}
      </p>
      <p className="order-card__total">Итого: {formatPrice(order.total)}</p>
    </article>
  )
}

export default OrderCard
