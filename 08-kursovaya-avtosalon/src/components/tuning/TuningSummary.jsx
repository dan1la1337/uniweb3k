import Button from 'components/ui/Button'
import { formatPrice } from 'utils/formatters'
import './TuningSummary.css'

// Итог конфигурации: выбранные опции, мощность и цена.
// Сам ничего не считает: готовые числа приходят из страницы через пропсы.
function TuningSummary({ car, options, power, tuningPrice, onAdd, onReset }) {
  return (
    <div className="tuning-summary">
      <h2 className="tuning-summary__title">Ваша конфигурация</h2>

      {options.length === 0 ? (
        <p className="tuning-summary__text">Опции тюнинга не выбраны.</p>
      ) : (
        <ul className="tuning-summary__list">
          {options.map((option) => (
            <li key={option.id} className="tuning-summary__item">
              <span>{option.title}</span>
              <span className="tuning-summary__price">{formatPrice(option.price)}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="tuning-summary__row">
        <span>Мощность</span>
        <span>
          {power} л.с.
          {power > car.power && (
            <span className="tuning-summary__gain"> (+{power - car.power})</span>
          )}
        </span>
      </div>
      <div className="tuning-summary__row">
        <span>Автомобиль</span>
        <span>{formatPrice(car.price)}</span>
      </div>
      <div className="tuning-summary__row">
        <span>Тюнинг</span>
        <span>{formatPrice(tuningPrice)}</span>
      </div>
      <div className="tuning-summary__row tuning-summary__row--total">
        <span>Итого</span>
        <span>{formatPrice(car.price + tuningPrice)}</span>
      </div>

      <div className="tuning-summary__actions">
        <Button fullWidth onClick={onAdd}>
          Добавить в корзину
        </Button>
        <Button variant="secondary" fullWidth onClick={onReset} disabled={options.length === 0}>
          Сбросить тюнинг
        </Button>
      </div>
    </div>
  )
}

export default TuningSummary
