import { useCallback, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getCarById } from 'api/carsApi'
import { getTuningCategories } from 'api/tuningApi'
import { useApi } from 'hooks/useApi'
import { useCart } from 'hooks/useCart'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import { getCarTitle } from 'utils/formatters'
import {
  buildCartItem,
  buildPreview,
  calcPower,
  calcTuningPrice,
  getDefaultOptionIds,
  getSelectedOptions,
  toggleOption,
} from 'utils/tuning'
import CarPreview from 'components/car/CarPreview'
import TuningCategory from 'components/tuning/TuningCategory'
import TuningSummary from 'components/tuning/TuningSummary'
import Button from 'components/ui/Button'
import Loader from 'components/ui/Loader'
import Message from 'components/ui/Message'
import './TuningPage.css'

// Конфигуратор тюнинга. Страница хранит список выбранных опций и передаёт его вниз:
// категориям — чтобы отметить выбранное, рисунку и итогу — чтобы показать результат.
function TuningPage() {
  const { carId } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()

  const loadCar = useCallback((signal) => getCarById(carId, signal), [carId])
  const carRequest = useApi(loadCar)
  const tuningRequest = useApi(getTuningCategories)

  // null означает «пользователь ещё ничего не менял»: тогда берём заводской набор
  const [selectedIds, setSelectedIds] = useState(null)

  const car = carRequest.data
  const categories = tuningRequest.data
  useDocumentTitle(car ? `Тюнинг ${getCarTitle(car)}` : 'Тюнинг')

  if (carRequest.isLoading || tuningRequest.isLoading) {
    return <Loader text="Загружаем конфигуратор…" />
  }

  const error = carRequest.error ?? tuningRequest.error
  if (error) {
    return (
      <div className="page">
        <Message type="error" title="Не удалось открыть конфигуратор" text={error.message}>
          <Button
            onClick={() => {
              carRequest.reload()
              tuningRequest.reload()
            }}
          >
            Повторить
          </Button>
          <Button to="/catalog" variant="secondary">
            В каталог
          </Button>
        </Message>
      </div>
    )
  }

  // Все числа ниже вычисляются из одного состояния — списка выбранных опций
  const currentIds = selectedIds ?? getDefaultOptionIds(categories)
  const options = getSelectedOptions(categories, currentIds)
  const power = calcPower(car.power, options)
  const title = getCarTitle(car)

  function handleToggle(category, optionId) {
    setSelectedIds(toggleOption(currentIds, category, optionId))
  }

  function handleAdd() {
    addItem(buildCartItem(car, options))
    navigate('/cart')
  }

  return (
    <div className="page tuning-page">
      <Link className="page__back" to={`/catalog/${car.id}`}>
        ← Назад к автомобилю
      </Link>
      <h1 className="page__title">Тюнинг {title}</h1>
      <p className="page__subtitle">Отмечайте опции: рисунок, мощность и цена обновятся сразу.</p>

      <div className="tuning-page__grid">
        <div className="tuning-page__options">
          {categories.map((category) => (
            <TuningCategory
              key={category.id}
              category={category}
              selectedIds={currentIds}
              bodyType={car.bodyType}
              onToggle={handleToggle}
            />
          ))}
        </div>

        <aside className="tuning-page__aside">
          <div className="tuning-page__image">
            <CarPreview
              bodyType={car.bodyType}
              preview={buildPreview(car, options)}
              title={title}
            />
          </div>
          <TuningSummary
            car={car}
            options={options}
            power={power}
            tuningPrice={calcTuningPrice(options)}
            onAdd={handleAdd}
            onReset={() => setSelectedIds(null)}
          />
        </aside>
      </div>
    </div>
  )
}

export default TuningPage
