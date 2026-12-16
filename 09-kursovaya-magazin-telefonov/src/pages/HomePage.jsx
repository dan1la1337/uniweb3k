import { getPhones } from 'api/phonesApi'
import { useApi } from 'hooks/useApi'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import { getPopular } from 'utils/catalog'
import PhoneList from 'components/catalog/PhoneList'
import PhonePreview from 'components/phone/PhonePreview'
import Button from 'components/ui/Button'
import Loader from 'components/ui/Loader'
import Message from 'components/ui/Message'
import './HomePage.css'

const advantages = [
  { title: 'Официальная гарантия', text: 'Год гарантии производителя на каждый телефон.' },
  { title: 'Доставка за 1 день', text: 'Курьер привезёт заказ по городу на следующий день.' },
  { title: 'Сравнение моделей', text: 'До трёх телефонов в одной таблице с подсветкой лучшего.' },
  { title: 'Оплата при получении', text: 'Картой или наличными, когда проверите покупку.' },
]

function HomePage() {
  useDocumentTitle('')
  const { data: phones, error, isLoading, reload } = useApi(getPhones)

  let popular
  if (isLoading) {
    popular = <Loader text="Загружаем популярные модели…" />
  } else if (error) {
    popular = (
      <Message type="error" title="Не удалось загрузить телефоны" text={error.message}>
        <Button onClick={reload}>Повторить</Button>
      </Message>
    )
  } else {
    popular = <PhoneList phones={getPopular(phones, 4)} />
  }

  return (
    <div className="page">
      <section className="home-page__hero">
        <div className="home-page__intro">
          <p className="home-page__eyebrow">Магазин сотовых телефонов</p>
          <h1 className="home-page__title">Смартфон, который подходит именно вам</h1>
          <p className="home-page__text">
            12 моделей от Apple, Samsung, Xiaomi, Google, HONOR и realme. Выберите цвет и память,
            сравните характеристики и оформите заказ за пару минут.
          </p>
          <div className="home-page__actions">
            <Button to="/catalog">Перейти в каталог</Button>
            <Button to="/compare" variant="secondary">
              Сравнить модели
            </Button>
          </div>
        </div>
        <div className="home-page__art" aria-hidden="true">
          <div className="home-page__phone home-page__phone--back">
            <PhonePreview brand="Google" os="android" color="#8b8fd6" title="" view="back" />
          </div>
          <div className="home-page__phone">
            <PhonePreview brand="Apple" os="ios" color="#2f3a52" title="" view="back" />
          </div>
        </div>
      </section>

      <section className="home-page__section">
        <h2 className="home-page__heading">Популярные модели</h2>
        {popular}
      </section>

      <section className="home-page__section">
        <h2 className="home-page__heading">Почему «Сота»</h2>
        <ul className="home-page__advantages">
          {advantages.map((item, index) => (
            <li key={item.title} className="home-page__advantage">
              <span className="home-page__number">0{index + 1}</span>
              <h3 className="home-page__advantage-title">{item.title}</h3>
              <p className="home-page__advantage-text">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default HomePage
