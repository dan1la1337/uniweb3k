import { Link } from 'react-router-dom'
import PhonePreview from 'components/phone/PhonePreview'
import { formatPrice, formatScreen, getPhoneTitle } from 'utils/formatters'
import { getMinPrice } from 'utils/phone'
import './PhoneCard.css'

// Карточка телефона в каталоге и на главной
function PhoneCard({ phone }) {
  const title = getPhoneTitle(phone)
  const link = `/catalog/${phone.id}`

  return (
    <article className="phone-card">
      <Link className="phone-card__image" to={link} tabIndex={-1} aria-hidden="true">
        <PhonePreview
          brand={phone.brand}
          os={phone.os}
          color={phone.colors[0].hex}
          title={title}
          view="back"
        />
      </Link>

      <div className="phone-card__body">
        <p className="phone-card__brand">{phone.brand}</p>
        <h3 className="phone-card__title">
          <Link className="phone-card__link" to={link}>
            {phone.model}
          </Link>
        </h3>
        <p className="phone-card__specs">
          {formatScreen(phone.screen)} · {phone.camera} Мп · {phone.battery} мА·ч
        </p>

        <ul className="phone-card__colors" aria-label="Цвета">
          {phone.colors.map((color) => (
            <li
              key={color.id}
              className="phone-card__swatch"
              style={{ background: color.hex }}
              title={color.name}
            />
          ))}
        </ul>

        {!phone.inStock && <p className="phone-card__stock">Нет в наличии</p>}

        <div className="phone-card__footer">
          <p className="phone-card__price">от {formatPrice(getMinPrice(phone))}</p>
          <p className="phone-card__rating">★ {phone.rating}</p>
        </div>
      </div>
    </article>
  )
}

export default PhoneCard
