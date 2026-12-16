import { useCart } from 'hooks/useCart'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import { formatPrice, pluralize } from 'utils/formatters'
import CartItem from 'components/cart/CartItem'
import Button from 'components/ui/Button'
import Card from 'components/ui/Card'
import Message from 'components/ui/Message'
import './CartPage.css'

function CartPage() {
  useDocumentTitle('Корзина')
  const { items, total, removeItem, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="page">
        <h1 className="page__title">Корзина</h1>
        <Message title="Корзина пуста" text="Выберите автомобиль в каталоге и настройте тюнинг.">
          <Button to="/catalog">Перейти в каталог</Button>
        </Message>
      </div>
    )
  }

  return (
    <div className="page cart-page">
      <h1 className="page__title">Корзина</h1>

      <div className="cart-page__grid">
        <ul className="cart-page__list">
          {items.map((item) => (
            <li key={item.id}>
              <CartItem item={item} onRemove={removeItem} />
            </li>
          ))}
        </ul>

        <Card title="Итого" className="cart-page__summary">
          <p className="cart-page__count">
            {items.length} {pluralize(items.length, ['автомобиль', 'автомобиля', 'автомобилей'])}
          </p>
          <p className="cart-page__total">{formatPrice(total)}</p>
          <div className="cart-page__actions">
            {/* Страница оформления защищена: гостя маршрут отправит на вход */}
            <Button to="/checkout" fullWidth>
              Оформить заказ
            </Button>
            <Button variant="secondary" fullWidth onClick={clearCart}>
              Очистить корзину
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default CartPage
