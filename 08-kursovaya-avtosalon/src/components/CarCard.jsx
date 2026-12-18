import { Link } from 'react-router-dom'
import CarImage from 'components/CarImage'
import { formatPrice } from 'utils/formatPrice'
import './CarCard.css'

// Карточка автомобиля в каталоге. Данные автомобиля приходят через пропс car.
function CarCard({ car }) {
  return (
    <article className="car-card">
      <CarImage color={car.color} />
      <h2 className="car-card__title">
        {car.brand} {car.model}
      </h2>
      <p className="car-card__info">
        {car.year} год, {car.power} л. с.
      </p>
      <p className="car-card__price">{formatPrice(car.price)}</p>
      <Link className="car-card__button" to={`/tuning/${car.id}`}>
        Выбрать тюнинг
      </Link>
    </article>
  )
}

export default CarCard
