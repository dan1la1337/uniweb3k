import { useCallback, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getPhoneById } from 'api/phonesApi'
import { getReviews } from 'api/reviewsApi'
import { useApi } from 'hooks/useApi'
import { useCart } from 'hooks/useCart'
import { useCompare } from 'hooks/useCompare'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import { formatPrice, getPhoneTitle } from 'utils/formatters'
import { buildCartItem, getColor, getMemory, getPrice } from 'utils/phone'
import ColorPicker from 'components/phone/ColorPicker'
import MemoryPicker from 'components/phone/MemoryPicker'
import PhonePreview from 'components/phone/PhonePreview'
import ReviewForm from 'components/phone/ReviewForm'
import ReviewList from 'components/phone/ReviewList'
import SpecList from 'components/phone/SpecList'
import Button from 'components/ui/Button'
import Card from 'components/ui/Card'
import Loader from 'components/ui/Loader'
import Message from 'components/ui/Message'
import './PhonePage.css'

function PhonePage() {
  const { phoneId } = useParams()
  const { addItem } = useCart()
  const { isInCompare, isFull, addToCompare, removeFromCompare } = useCompare()

  // Функции загрузки зависят от id в адресе, поэтому обёрнуты в useCallback
  const loadPhone = useCallback((signal) => getPhoneById(phoneId, signal), [phoneId])
  const loadReviews = useCallback((signal) => getReviews(phoneId, signal), [phoneId])
  const { data: phone, error, isLoading, reload } = useApi(loadPhone)
  const reviewsState = useApi(loadReviews)

  // Выбор покупателя. null — ещё ничего не выбрано, тогда берётся первый цвет и минимальная память.
  const [colorId, setColorId] = useState(null)
  const [memoryGb, setMemoryGb] = useState(null)
  // Позиция, которую только что положили в корзину: показываем подтверждение
  const [addedItemId, setAddedItemId] = useState(null)

  useDocumentTitle(phone ? getPhoneTitle(phone) : 'Телефон')

  if (isLoading) {
    return <Loader text="Загружаем телефон…" />
  }

  if (error) {
    const isNotFound = error.status === 404
    return (
      <div className="page">
        <Message
          type="error"
          title={isNotFound ? 'Телефон не найден' : 'Не удалось загрузить телефон'}
          text={error.message}
        >
          {isNotFound ? (
            <Button to="/catalog">Вернуться в каталог</Button>
          ) : (
            <Button onClick={reload}>Повторить</Button>
          )}
        </Message>
      </div>
    )
  }

  const title = getPhoneTitle(phone)
  // Если открыт другой телефон, а выбор остался от прошлого, getColor и getMemory вернут значения по умолчанию
  const color = getColor(phone, colorId)
  const gb = getMemory(phone, memoryGb)
  const price = getPrice(phone, gb)
  const cartItem = buildCartItem(phone, color, gb)
  const inCompare = isInCompare(phone.id)

  function handleAddToCart() {
    addItem(cartItem)
    setAddedItemId(cartItem.id)
  }

  function handleCompare() {
    if (inCompare) removeFromCompare(phone.id)
    else addToCompare(phone.id)
  }

  let reviewsContent
  if (reviewsState.isLoading) {
    reviewsContent = <Loader text="Загружаем отзывы…" />
  } else if (reviewsState.error) {
    reviewsContent = (
      <Message type="error" title="Не удалось загрузить отзывы" text={reviewsState.error.message}>
        <Button onClick={reviewsState.reload}>Повторить</Button>
      </Message>
    )
  } else if (reviewsState.data.length === 0) {
    reviewsContent = <Message title="Отзывов пока нет" text="Будьте первым, кто оценит модель." />
  } else {
    reviewsContent = <ReviewList reviews={reviewsState.data} />
  }

  return (
    <div className="page">
      <Link className="page__back" to="/catalog">
        ← Каталог
      </Link>

      <div className="phone-page__top">
        <div className="phone-page__preview">
          <PhonePreview brand={phone.brand} os={phone.os} color={color.hex} title={title} />
        </div>

        <div className="phone-page__info">
          <p className="phone-page__brand">{phone.brand}</p>
          <h1 className="page__title">{title}</h1>
          <p className="phone-page__rating">
            ★ {phone.rating} · {phone.year} год
          </p>
          <p className="phone-page__description">{phone.description}</p>

          <ColorPicker colors={phone.colors} selectedId={color.id} onSelect={setColorId} />
          <MemoryPicker variants={phone.memory} selectedGb={gb} onSelect={setMemoryGb} />

          <p className="phone-page__price">{formatPrice(price)}</p>

          <div className="phone-page__actions">
            <Button onClick={handleAddToCart} disabled={!phone.inStock}>
              {phone.inStock ? 'В корзину' : 'Нет в наличии'}
            </Button>
            <Button
              variant={inCompare ? 'accent' : 'secondary'}
              onClick={handleCompare}
              disabled={!inCompare && isFull}
            >
              {inCompare ? 'В сравнении ✓' : 'Сравнить'}
            </Button>
          </div>

          {!inCompare && isFull && (
            <p className="phone-page__hint">
              В сравнении уже три телефона.{' '}
              <Link className="phone-page__link" to="/compare">
                Открыть сравнение
              </Link>
            </p>
          )}
          {addedItemId === cartItem.id && (
            <p className="phone-page__notice" role="status">
              Добавлено в корзину.{' '}
              <Link className="phone-page__link" to="/cart">
                Перейти в корзину
              </Link>
            </p>
          )}
        </div>
      </div>

      <Card title="Характеристики" className="phone-page__specs">
        <SpecList phone={phone} />
      </Card>

      <section className="phone-page__reviews">
        <div className="phone-page__review-list">
          <h2 className="phone-page__heading">Отзывы</h2>
          {reviewsContent}
        </div>
        <Card title="Оставить отзыв">
          <ReviewForm phoneId={phone.id} onAdded={reviewsState.reload} />
        </Card>
      </section>
    </div>
  )
}

export default PhonePage
