import { Link } from 'react-router-dom'
import CarPreview from 'components/car/CarPreview'
import Button from 'components/ui/Button'
import { BODY_TYPES, formatPrice, getCarTitle } from 'utils/formatters'
import './CarCard.css'

// Карточка автомобиля в каталоге
function CarCard({ car }) {
  const title = getCarTitle(car)

  return (
    <article className="car-card">
      <Link className="car-card__image" to={`/catalog/${car.id}`}>
        <CarPreview bodyType={car.bodyType} preview={{ color: car.color }} title={title} />
      </Link>

      <div className="car-card__body">
        <span
          className={
            car.inStock ? 'car-card__status car-card__status--in-stock' : 'car-card__status'
          }
        >
          {car.inStock ? 'В наличии' : 'Под заказ'}
        </span>
        <h3 className="car-card__title">
          <Link className="car-card__link" to={`/catalog/${car.id}`}>
            {title}
          </Link>
        </h3>
        <p className="car-card__text">
          {car.year} · {BODY_TYPES[car.bodyType]} · {car.power} л.с.
        </p>
        <p className="car-card__price">{formatPrice(car.price)}</p>

        <div className="car-card__actions">
          <Button to={`/catalog/${car.id}`} variant="secondary">
            Подробнее
          </Button>
          <Button to={`/catalog/${car.id}/tuning`}>Тюнинг</Button>
        </div>
      </div>
    </article>
  )
}

export default CarCard
