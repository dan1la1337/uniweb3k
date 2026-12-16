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
  const { items, count, total, maxQuantity, changeQuantity, removeItem, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="page">
        <h1 className="page__title">Корзина</h1>
        <Message title="Корзина пуста" text="Выберите телефон в каталоге и нажмите «В корзину».">
          <Button to="/catalog">Перейти в каталог</Button>
        </Message>
      </div>
    )
  }

  return (
    <div className="page">
      <h1 className="page__title">Корзина</h1>
      <div className="cart-page__grid">
        <ul className="cart-page__list">
          {items.map((item) => (
            <li key={item.id}>
              <CartItem
                item={item}
                maxQuantity={maxQuantity}
                onChangeQuantity={changeQuantity}
                onRemove={removeItem}
              />
            </li>
          ))}
        </ul>

        <Card title="Итого" className="cart-page__summary">
          <p className="cart-page__row">
            {count} {pluralize(count, ['товар', 'товара', 'товаров'])}
          </p>
          <p className="cart-page__total">{formatPrice(total)}</p>
          <div className="cart-page__actions">
            <Button to="/checkout" fullWidth>
              Оформить заказ
            </Button>
            <Button variant="danger" fullWidth onClick={clearCart}>
              Очистить корзину
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default CartPage
