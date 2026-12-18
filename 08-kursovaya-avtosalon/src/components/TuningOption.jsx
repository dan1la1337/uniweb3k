import { formatPrice } from 'utils/formatPrice'
import './TuningOption.css'

// Одна опция тюнинга с флажком. О щелчке сообщает родителю через onToggle.
function TuningOption({ option, isChecked, onToggle }) {
  return (
    <label className="tuning-option">
      <input
        className="tuning-option__checkbox"
        type="checkbox"
        checked={isChecked}
        onChange={() => onToggle(option.id)}
      />
      <span className="tuning-option__name">{option.name}</span>
      <span className="tuning-option__price">{formatPrice(option.price)}</span>
    </label>
  )
}

export default TuningOption
