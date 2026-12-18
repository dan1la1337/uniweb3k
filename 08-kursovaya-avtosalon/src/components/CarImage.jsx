import './CarImage.css'

// Рисунок автомобиля. Цвет кузова приходит через пропс color.
function CarImage({ color }) {
  return (
    <svg className="car-image" viewBox="0 0 200 90" aria-hidden="true">
      <path
        d="M20 60 L40 35 L140 35 L170 55 L185 60 L185 72 L20 72 Z"
        fill={color}
        stroke="#374151"
      />
      <path d="M50 40 L95 40 L95 55 L40 55 Z" fill="#bfdbfe" />
      <path d="M102 40 L135 40 L155 55 L102 55 Z" fill="#bfdbfe" />
      <circle cx="55" cy="72" r="13" fill="#1f2937" />
      <circle cx="150" cy="72" r="13" fill="#1f2937" />
    </svg>
  )
}

export default CarImage
