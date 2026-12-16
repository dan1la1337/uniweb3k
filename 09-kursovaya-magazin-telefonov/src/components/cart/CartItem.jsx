import { Link } from 'react-router-dom'
import PhonePreview from 'components/phone/PhonePreview'
import Button from 'components/ui/Button'
import { formatMemory, formatPrice, getPhoneTitle } from 'utils/formatters'
import './CartItem.css'

// Позиция корзины: телефон в выбранном цвете и с выбранной памятью, количество и сумма
function CartItem({ item, maxQuantity, onChangeQuantity, onRemove }) {
  const title = getPhoneTitle(item)

  return (
    <article className="cart-item">
      <div className="cart-item__image">
        <PhonePreview
          brand={item.brand}
          os={item.os}
          color={item.colorHex}
          title={title}
          view="back"
        />
      </div>

      <div className="cart-item__body">
        <h3 className="cart-item__title">
          <Link className="cart-item__link" to={`/catalog/${item.phoneId}`}>
            {title}
          </Link>
        </h3>
        <p className="cart-item__text">
          {item.colorName} · {formatMemory(item.memory)}
        </p>
        <p className="cart-item__text">{formatPrice(item.price)} за штуку</p>
      </div>

      <div className="cart-item__quantity" role="group" aria-label="Количество">
        <button
          className="cart-item__step"
          type="button"
          aria-label="Уменьшить количество"
          disabled={item.quantity <= 1}
          onClick={() => onChangeQuantity(item.id, -1)}
        >
          −
        </button>
        <span className="cart-item__count">{item.quantity}</span>
        <button
          className="cart-item__step"
          type="button"
          aria-label="Увеличить количество"
          disabled={item.quantity >= maxQuantity}
          onClick={() => onChangeQuantity(item.id, 1)}
        >
          +
        </button>
      </div>

      <div className="cart-item__aside">
        <p className="cart-item__sum">{formatPrice(item.price * item.quantity)}</p>
        <Button variant="danger" onClick={() => onRemove(item.id)}>
          Удалить
        </Button>
      </div>
    </article>
  )
}

export default CartItem
