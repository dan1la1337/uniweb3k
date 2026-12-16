import CarCard from './CarCard'
import './CarList.css'

// Сетка карточек автомобилей
function CarList({ cars }) {
  return (
    <ul className="car-list">
      {cars.map((car) => (
        <li key={car.id} className="car-list__item">
          <CarCard car={car} />
        </li>
      ))}
    </ul>
  )
}

export default CarList
