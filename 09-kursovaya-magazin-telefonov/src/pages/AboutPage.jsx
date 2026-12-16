import { useDocumentTitle } from 'hooks/useDocumentTitle'
import Card from 'components/ui/Card'
import './AboutPage.css'

const hours = [
  ['Понедельник — пятница', '10:00 — 21:00'],
  ['Суббота', '10:00 — 20:00'],
  ['Воскресенье', '11:00 — 19:00'],
]

const facts = [
  { value: '12', label: 'моделей в каталоге' },
  { value: '6', label: 'производителей' },
  { value: '1 год', label: 'гарантии на всё' },
]

function AboutPage() {
  useDocumentTitle('О магазине')

  return (
    <div className="page">
      <h1 className="page__title">О магазине «Сота»</h1>
      <p className="page__subtitle">
        Продаём смартфоны с официальной гарантией. Перед покупкой телефон можно подержать в руках и
        сравнить с другими моделями.
      </p>

      <ul className="about-page__facts">
        {facts.map((fact) => (
          <li key={fact.label} className="about-page__fact">
            <span className="about-page__value">{fact.value}</span>
            <span className="about-page__label">{fact.label}</span>
          </li>
        ))}
      </ul>

      <div className="about-page__grid">
        <Card title="Адрес">
          <p className="about-page__text">ул. Примерная, 1, торговый центр «Центральный», 1 этаж</p>
          <p className="about-page__text">Пункт выдачи заказов: ул. Примерная, 1, вход со двора</p>
          <p className="about-page__text">
            Телефон:{' '}
            <a className="about-page__link" href="tel:+78000000000">
              8 (800) 000-00-00
            </a>
          </p>
        </Card>

        <Card title="Часы работы">
          <dl className="about-page__hours">
            {hours.map(([days, time]) => (
              <div key={days} className="about-page__row">
                <dt className="about-page__days">{days}</dt>
                <dd className="about-page__time">{time}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card title="Доставка и оплата">
          <p className="about-page__text">
            Самовывоз в день заказа. Курьер по городу — на следующий день, бесплатно.
          </p>
          <p className="about-page__text">Оплата картой или наличными при получении.</p>
        </Card>
      </div>
    </div>
  )
}

export default AboutPage
