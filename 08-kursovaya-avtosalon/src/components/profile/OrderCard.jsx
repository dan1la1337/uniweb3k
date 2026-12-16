import CartItem from 'components/cart/CartItem'
import { formatDate, formatPrice } from 'utils/formatters'
import './OrderCard.css'

// Один заказ в личном кабинете
function OrderCard({ order }) {
  return (
    <article className="order-card">
      <header className="order-card__header">
        <h3 className="order-card__title">Заказ № {order.id}</h3>
        <p className="order-card__text">от {formatDate(order.createdAt)}</p>
        <p className="order-card__status">{order.status}</p>
      </header>

      {order.items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      <p className="order-card__total">Сумма заказа: {formatPrice(order.total)}</p>
    </article>
  )
}

export default OrderCard
