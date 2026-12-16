import { useDocumentTitle } from 'hooks/useDocumentTitle'
import Card from 'components/ui/Card'
import './AboutPage.css'

const services = [
  { title: 'Продажа', text: 'Новые автомобили семи марок с официальной гарантией.' },
  { title: 'Тюнинг', text: 'Собственный центр: покраска, диски, подвеска, двигатель, салон.' },
  { title: 'Тест-драйв', text: 'Запись на странице автомобиля, поездка в удобный день.' },
  { title: 'Доставка', text: 'Автовозом в другой город или самовывоз из салона.' },
]

function AboutPage() {
  useDocumentTitle('О салоне')

  return (
    <div className="page about-page">
      <h1 className="page__title">О салоне</h1>
      <p className="page__subtitle">
        «Мотор-Ателье» продаёт новые автомобили и дорабатывает их до выдачи покупателю.
      </p>

      <ul className="about-page__services">
        {services.map((service) => (
          <li key={service.title} className="about-page__service">
            <Card title={service.title}>
              <p className="about-page__text">{service.text}</p>
            </Card>
          </li>
        ))}
      </ul>

      <Card title="Контакты">
        <address className="about-page__contacts">
          <p className="about-page__text">Нижний Новгород, ул. Примерная, 1</p>
          <p className="about-page__text">
            Телефон:{' '}
            <a className="about-page__link" href="tel:+78310000000">
              +7 (831) 000-00-00
            </a>
          </p>
          <p className="about-page__text">Ежедневно с 9:00 до 21:00</p>
        </address>
      </Card>
    </div>
  )
}

export default AboutPage
