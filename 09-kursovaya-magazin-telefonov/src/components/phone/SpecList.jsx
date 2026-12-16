import { formatMemory, formatScreen, OS_NAMES } from 'utils/formatters'
import './SpecList.css'

// Список характеристик телефона
function SpecList({ phone }) {
  const specs = [
    ['Система', OS_NAMES[phone.os]],
    ['Год выхода', phone.year],
    ['Диагональ экрана', formatScreen(phone.screen)],
    ['Процессор', phone.cpu],
    ['Основная камера', `${phone.camera} Мп`],
    ['Аккумулятор', `${phone.battery} мА·ч`],
    ['Память', phone.memory.map((variant) => formatMemory(variant.gb)).join(' / ')],
    ['Цвета', phone.colors.map((color) => color.name).join(', ')],
  ]

  return (
    <dl className="spec-list">
      {specs.map(([term, value]) => (
        <div key={term} className="spec-list__row">
          <dt className="spec-list__term">{term}</dt>
          <dd className="spec-list__value">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default SpecList
