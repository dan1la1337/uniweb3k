import CarPreview from 'components/car/CarPreview'
import Button from 'components/ui/Button'
import { formatPrice, getCarTitle } from 'utils/formatters'
import './CartItem.css'

// Позиция корзины или заказа: автомобиль с выбранным тюнингом.
// Кнопка удаления показывается, только если передан onRemove.
function CartItem({ item, onRemove }) {
  const title = getCarTitle(item.car)

  return (
    <article className="cart-item">
      <div className="cart-item__image">
        <CarPreview bodyType={item.car.bodyType} preview={item.preview} title={title} />
      </div>

      <div className="cart-item__body">
        <h3 className="cart-item__title">{title}</h3>
        <p className="cart-item__text">
          {item.car.year} · {item.power} л.с. · {formatPrice(item.car.price)}
        </p>

        {item.options.length > 0 ? (
          <ul className="cart-item__options">
            {item.options.map((option) => (
              <li key={option.id} className="cart-item__option">
                {option.categoryTitle}: {option.title} — {formatPrice(option.price)}
              </li>
            ))}
          </ul>
        ) : (
          <p className="cart-item__text">Без тюнинга</p>
        )}
      </div>

      <div className="cart-item__aside">
        <p className="cart-item__price">{formatPrice(item.total)}</p>
        {onRemove && (
          <Button variant="danger" onClick={() => onRemove(item.id)}>
            Удалить
          </Button>
        )}
      </div>
    </article>
  )
}

export default CartItem
