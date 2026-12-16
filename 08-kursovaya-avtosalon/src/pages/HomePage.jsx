import { getCars } from 'api/carsApi'
import { useApi } from 'hooks/useApi'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import CarList from 'components/catalog/CarList'
import Button from 'components/ui/Button'
import Loader from 'components/ui/Loader'
import Message from 'components/ui/Message'
import './HomePage.css'

const steps = [
  { title: 'Выберите автомобиль', text: 'В каталоге есть фильтры по марке, кузову и цене.' },
  { title: 'Настройте тюнинг', text: 'Цвет, диски, подвеска, двигатель, кузов и салон.' },
  { title: 'Оформите заказ', text: 'Автомобиль доработают в нашем центре до выдачи.' },
]

function HomePage() {
  useDocumentTitle('')
  const { data: cars, error, isLoading, reload } = useApi(getCars)

  // Содержимое блока зависит от состояния запроса, поэтому собираем его в переменную
  let popular
  if (isLoading) {
    popular = <Loader text="Загружаем автомобили…" />
  } else if (error) {
    popular = (
      <Message type="error" title="Не удалось загрузить автомобили" text={error.message}>
        <Button onClick={reload}>Повторить</Button>
      </Message>
    )
  } else {
    popular = <CarList cars={cars.filter((car) => car.popular).slice(0, 4)} />
  }

  return (
    <div className="page home-page">
      <section className="home-page__hero">
        <h1 className="home-page__title">Новый автомобиль с тюнингом от салона</h1>
        <p className="home-page__lead">
          Соберите автомобиль под себя в конфигураторе: цена и внешний вид меняются сразу.
        </p>
        <div className="home-page__actions">
          <Button to="/catalog">Перейти в каталог</Button>
          <Button to="/about" variant="secondary">
            О салоне
          </Button>
        </div>
      </section>

      <section className="home-page__section">
        <h2 className="home-page__heading">Как это работает</h2>
        <ol className="home-page__steps">
          {steps.map((step, index) => (
            <li key={step.title} className="home-page__step">
              <span className="home-page__step-number">{index + 1}</span>
              <h3 className="home-page__step-title">{step.title}</h3>
              <p className="home-page__step-text">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="home-page__section">
        <h2 className="home-page__heading">Популярные автомобили</h2>
        {popular}
      </section>
    </div>
  )
}

export default HomePage
