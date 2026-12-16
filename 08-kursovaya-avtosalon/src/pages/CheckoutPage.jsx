import { useNavigate } from 'react-router-dom'
import { createOrder } from 'api/ordersApi'
import { useAuth } from 'hooks/useAuth'
import { useCart } from 'hooks/useCart'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import { useForm } from 'hooks/useForm'
import { formatPrice } from 'utils/formatters'
import { validateCheckout } from 'utils/validators'
import CartItem from 'components/cart/CartItem'
import Button from 'components/ui/Button'
import Card from 'components/ui/Card'
import Form from 'components/ui/Form'
import FormField from 'components/ui/FormField'
import Message from 'components/ui/Message'
import './CheckoutPage.css'

const deliveryOptions = [
  { value: 'pickup', label: 'Самовывоз из салона' },
  { value: 'delivery', label: 'Доставка автовозом' },
]

const paymentOptions = [
  { value: 'cash', label: 'Оплата в салоне' },
  { value: 'credit', label: 'Автокредит' },
  { value: 'trade-in', label: 'Трейд-ин с доплатой' },
]

// Оформление заказа. Маршрут защищён, поэтому user и token здесь всегда есть.
function CheckoutPage() {
  useDocumentTitle('Оформление заказа')
  const navigate = useNavigate()
  const { user, token } = useAuth()
  const { items, total, clearCart } = useCart()

  const form = useForm({
    initialValues: {
      name: user.name,
      phone: user.phone,
      email: user.email,
      delivery: 'pickup',
      address: '',
      payment: 'cash',
      comment: '',
      agree: false,
    },
    validate: validateCheckout,
    onSubmit: async (values) => {
      // Согласие нужно только форме, в заказ оно не попадает
      const customer = { ...values }
      delete customer.agree
      const order = await createOrder(token, { items, customer, total })
      navigate('/profile', { state: { createdOrderId: order.id } })
      clearCart()
    },
  })

  if (items.length === 0) {
    return (
      <div className="page">
        <h1 className="page__title">Оформление заказа</h1>
        <Message title="Корзина пуста" text="Добавьте автомобиль, чтобы оформить заказ.">
          <Button to="/catalog">Перейти в каталог</Button>
        </Message>
      </div>
    )
  }

  return (
    <div className="page checkout-page">
      <h1 className="page__title">Оформление заказа</h1>

      <div className="checkout-page__grid">
        <Card title="Данные покупателя">
          <Form
            onSubmit={form.handleSubmit}
            error={form.submitError}
            submitText="Подтвердить заказ"
            isSubmitting={form.isSubmitting}
          >
            <FormField label="Имя и фамилия" autoComplete="name" {...form.getFieldProps('name')} />
            <FormField
              label="Телефон"
              type="tel"
              autoComplete="tel"
              {...form.getFieldProps('phone')}
            />
            <FormField
              label="Электронная почта"
              type="email"
              autoComplete="email"
              {...form.getFieldProps('email')}
            />
            <FormField
              label="Способ получения"
              type="select"
              options={deliveryOptions}
              {...form.getFieldProps('delivery')}
            />
            {/* Адрес нужен только при доставке, поэтому поле показываем по условию */}
            {form.values.delivery === 'delivery' && (
              <FormField
                label="Адрес доставки"
                autoComplete="street-address"
                {...form.getFieldProps('address')}
              />
            )}
            <FormField
              label="Способ оплаты"
              type="select"
              options={paymentOptions}
              {...form.getFieldProps('payment')}
            />
            <FormField
              label="Комментарий к заказу"
              type="textarea"
              {...form.getFieldProps('comment')}
            />
            <FormField
              label="Согласен на обработку персональных данных"
              type="checkbox"
              {...form.getFieldProps('agree')}
            />
          </Form>
        </Card>

        <Card title="Ваш заказ">
          <ul className="checkout-page__list">
            {items.map((item) => (
              <li key={item.id}>
                <CartItem item={item} />
              </li>
            ))}
          </ul>
          <p className="checkout-page__total">Итого: {formatPrice(total)}</p>
        </Card>
      </div>
    </div>
  )
}

export default CheckoutPage
