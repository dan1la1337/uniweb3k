import './Card.css'

// Панель на белом фоне с необязательным заголовком. Содержимое передаётся через children.
function Card({ title, children, className = '' }) {
  return (
    <section className={`card ${className}`.trim()}>
      {title && <h2 className="card__title">{title}</h2>}
      {children}
    </section>
  )
}

export default Card
