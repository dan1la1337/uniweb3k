import { BODY_TYPES } from 'utils/formatters'
import './SpecList.css'

// Таблица характеристик автомобиля. power передаётся отдельно: после тюнинга мощность другая.
function SpecList({ car, power = car.power }) {
  const specs = [
    { label: 'Год выпуска', value: car.year },
    { label: 'Кузов', value: BODY_TYPES[car.bodyType] },
    { label: 'Двигатель', value: car.engine },
    { label: 'Мощность', value: `${power} л.с.` },
    { label: 'Коробка передач', value: car.transmission },
    { label: 'Привод', value: car.drive },
    { label: 'Разгон до 100 км/ч', value: `${car.acceleration} с` },
    { label: 'Цвет', value: car.colorName },
  ]

  return (
    <dl className="spec-list">
      {specs.map((spec) => (
        <div key={spec.label} className="spec-list__row">
          <dt className="spec-list__label">{spec.label}</dt>
          <dd className="spec-list__value">{spec.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default SpecList
