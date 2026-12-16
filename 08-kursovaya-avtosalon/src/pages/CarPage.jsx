import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCarById } from 'api/carsApi'
import { useApi } from 'hooks/useApi'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import { formatPrice, getCarTitle } from 'utils/formatters'
import CarPreview from 'components/car/CarPreview'
import SpecList from 'components/car/SpecList'
import TestDriveForm from 'components/car/TestDriveForm'
import Button from 'components/ui/Button'
import Card from 'components/ui/Card'
import Loader from 'components/ui/Loader'
import Message from 'components/ui/Message'
import './CarPage.css'

function CarPage() {
  // carId приходит из адреса /catalog/:carId и всегда является строкой
  const { carId } = useParams()

  // useCallback сохраняет одну и ту же функцию, пока не изменился carId,
  // поэтому useApi отправляет запрос заново только при переходе к другому автомобилю
  const loadCar = useCallback((signal) => getCarById(carId, signal), [carId])
  const { data: car, error, isLoading, reload } = useApi(loadCar)

  useDocumentTitle(car ? getCarTitle(car) : 'Автомобиль')

  if (isLoading) {
    return <Loader text="Загружаем автомобиль…" />
  }

  if (error) {
    const isNotFound = error.status === 404

    return (
      <div className="page">
        <Message
          type="error"
          title={isNotFound ? 'Автомобиль не найден' : 'Не удалось загрузить автомобиль'}
          text={isNotFound ? 'Возможно, он уже продан или адрес введён с ошибкой.' : error.message}
        >
          {!isNotFound && <Button onClick={reload}>Повторить</Button>}
          <Button to="/catalog" variant="secondary">
            В каталог
          </Button>
        </Message>
      </div>
    )
  }

  const title = getCarTitle(car)

  return (
    <div className="page car-page">
      <Link className="page__back" to="/catalog">
        ← Назад в каталог
      </Link>
      <h1 className="page__title">{title}</h1>
      <p className="page__subtitle">{car.description}</p>

      <div className="car-page__grid">
        <div className="car-page__image">
          <CarPreview bodyType={car.bodyType} preview={{ color: car.color }} title={title} />
        </div>

        <Card>
          <p className="car-page__status">{car.inStock ? 'В наличии' : 'Под заказ, 30 дней'}</p>
          <p className="car-page__price">{formatPrice(car.price)}</p>
          <Button to={`/catalog/${car.id}/tuning`} fullWidth>
            Настроить тюнинг и купить
          </Button>
        </Card>

        <Card title="Характеристики">
          <SpecList car={car} />
        </Card>

        <Card title="Запись на тест-драйв">
          <TestDriveForm carId={car.id} />
        </Card>
      </div>
    </div>
  )
}

export default CarPage
