import { formatMemory, formatPrice } from 'utils/formatters'
import './MemoryPicker.css'

// Выбор объёма памяти. У каждого варианта своя цена, она показана на кнопке.
function MemoryPicker({ variants, selectedGb, onSelect }) {
  return (
    <div className="memory-picker">
      <p className="memory-picker__label">Встроенная память</p>
      <div className="memory-picker__list" role="group" aria-label="Объём памяти">
        {variants.map((variant) => (
          <button
            key={variant.gb}
            className={
              variant.gb === selectedGb
                ? 'memory-picker__option memory-picker__option--active'
                : 'memory-picker__option'
            }
            type="button"
            aria-pressed={variant.gb === selectedGb}
            onClick={() => onSelect(variant.gb)}
          >
            <span className="memory-picker__size">{formatMemory(variant.gb)}</span>
            <span className="memory-picker__price">{formatPrice(variant.price)}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default MemoryPicker
