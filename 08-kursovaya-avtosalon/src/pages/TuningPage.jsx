import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CarImage from 'components/CarImage'
import RequestForm from 'components/RequestForm'
import StatusMessage from 'components/StatusMessage'
import TuningOption from 'components/TuningOption'
import tuningOptions from 'data/tuningOptions'
import { useCars } from 'hooks/useCars'
import { formatPrice } from 'utils/formatPrice'
import './TuningPage.css'

// Страница 2: выбор тюнинга для автомобиля, итоговая цена и заявка
function TuningPage() {
  const { carId } = useParams()
  const { cars, isLoading, error } = useCars()
  // id выбранных опций, например ['tint', 'audio']
  const [selectedIds, setSelectedIds] = useState([])

  if (isLoading) return <StatusMessage text="Загрузка…" />
  if (error) return <StatusMessage type="error" text={error} />

  const car = cars.find((item) => item.id === Number(carId))
  if (!car) return <StatusMessage type="error" text="Автомобиль не найден" />

  // Опция уже выбрана — убираем её, не выбрана — добавляем
  function handleToggle(optionId) {
    if (selectedIds.includes(optionId)) {
      setSelectedIds(selectedIds.filter((id) => id !== optionId))
    } else {
      setSelectedIds([...selectedIds, optionId])
    }
  }

  const selectedOptions = tuningOptions.filter((option) => selectedIds.includes(option.id))
  const tuningPrice = selectedOptions.reduce((sum, option) => sum + option.price, 0)
  const power = selectedIds.includes('chip') ? Math.round(car.power * 1.15) : car.power

  return (
    <>
      <Link className="tuning-page__back" to="/">
        ← Назад в каталог
      </Link>
      <h1 className="page__title">
        Тюнинг {car.brand} {car.model}
      </h1>

      <div className="tuning-page__columns">
        <section className="tuning-page__panel">
          <h2 className="tuning-page__subtitle">Опции</h2>
          {tuningOptions.map((option) => (
            <TuningOption
              key={option.id}
              option={option}
              isChecked={selectedIds.includes(option.id)}
              onToggle={handleToggle}
            />
          ))}
        </section>

        <section className="tuning-page__panel">
          <CarImage color={car.color} />
          <p className="tuning-page__row">Мощность: {power} л. с.</p>
          <p className="tuning-page__row">Автомобиль: {formatPrice(car.price)}</p>
          <p className="tuning-page__row">Тюнинг: {formatPrice(tuningPrice)}</p>
          <p className="tuning-page__total">Итого: {formatPrice(car.price + tuningPrice)}</p>
          <RequestForm />
        </section>
      </div>
    </>
  )
}

export default TuningPage
