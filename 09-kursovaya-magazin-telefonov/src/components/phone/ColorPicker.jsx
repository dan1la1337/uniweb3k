import './ColorPicker.css'

// Выбор цвета корпуса. Выбранный цвет хранит страница, компонент только показывает варианты.
function ColorPicker({ colors, selectedId, onSelect }) {
  const selected = colors.find((color) => color.id === selectedId)

  return (
    <div className="color-picker">
      <p className="color-picker__label">
        Цвет: <span className="color-picker__value">{selected.name}</span>
      </p>
      <div className="color-picker__list" role="group" aria-label="Цвет корпуса">
        {colors.map((color) => (
          <button
            key={color.id}
            className={
              color.id === selectedId
                ? 'color-picker__option color-picker__option--active'
                : 'color-picker__option'
            }
            type="button"
            title={color.name}
            aria-label={color.name}
            aria-pressed={color.id === selectedId}
            onClick={() => onSelect(color.id)}
          >
            <span className="color-picker__swatch" style={{ background: color.hex }} />
          </button>
        ))}
      </div>
    </div>
  )
}

export default ColorPicker
