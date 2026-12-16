import './Loader.css'

// Индикатор загрузки
function Loader({ text = 'Загрузка…' }) {
  return (
    <div className="loader" role="status">
      <span className="loader__spinner" />
      <span className="loader__text">{text}</span>
    </div>
  )
}

export default Loader
