import { formatMemory, formatPrice, getPhoneTitle } from 'utils/formatters'
import './OrderLines.css'

// Краткий список позиций: на странице оформления и в карточке заказа
function OrderLines({ items }) {
  return (
    <ul className="order-lines">
      {items.map((item) => (
        <li key={item.id} className="order-lines__item">
          <span className="order-lines__swatch" style={{ background: item.colorHex }} />
          <span className="order-lines__name">
            {getPhoneTitle(item)}, {item.colorName}, {formatMemory(item.memory)} × {item.quantity}
          </span>
          <span className="order-lines__sum">{formatPrice(item.price * item.quantity)}</span>
        </li>
      ))}
    </ul>
  )
}

export default OrderLines
