import { formatPrice } from 'utils/formatters'
import { isOptionAvailable } from 'utils/tuning'
import './TuningCategory.css'

// Одна категория тюнинга со списком опций.
// Если в категории можно выбрать один вариант, опции рисуются радиокнопками, иначе флажками.
function TuningCategory({ category, selectedIds, bodyType, onToggle }) {
  const inputType = category.type === 'single' ? 'radio' : 'checkbox'

  return (
    <fieldset className="tuning-category">
      <legend className="tuning-category__title">{category.title}</legend>
      <p className="tuning-category__text">{category.description}</p>

      <div className="tuning-category__options">
        {category.options.map((option) => {
          const isSelected = selectedIds.includes(option.id)
          const isAvailable = isOptionAvailable(option, bodyType)

          let optionClass = 'tuning-category__option'
          if (isSelected) optionClass += ' tuning-category__option--selected'
          if (!isAvailable) optionClass += ' tuning-category__option--disabled'

          return (
            <label key={option.id} className={optionClass}>
              <input
                className="tuning-category__input"
                type={inputType}
                name={category.id}
                checked={isSelected}
                disabled={!isAvailable}
                onChange={() => onToggle(category, option.id)}
              />
              <span className="tuning-category__name">{option.title}</span>
              <span className="tuning-category__description">
                {isAvailable ? option.description : 'Не подходит для этого кузова'}
              </span>
              <span className="tuning-category__price">
                {option.price > 0 ? `+ ${formatPrice(option.price)}` : 'Бесплатно'}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export default TuningCategory
