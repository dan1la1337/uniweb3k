import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__column">
          <p className="footer__brand">Сота</p>
          <p className="footer__text">Сотовые телефоны с гарантией и доставкой по городу.</p>
        </div>

        <div className="footer__column">
          <p className="footer__title">Покупателям</p>
          <Link className="footer__link" to="/catalog">
            Каталог телефонов
          </Link>
          <Link className="footer__link" to="/compare">
            Сравнение моделей
          </Link>
          <Link className="footer__link" to="/about">
            О магазине
          </Link>
        </div>

        <div className="footer__column">
          <p className="footer__title">Контакты</p>
          <a className="footer__link" href="tel:+78000000000">
            8 (800) 000-00-00
          </a>
          <p className="footer__text">ул. Примерная, 1</p>
          <p className="footer__text">Ежедневно с 10:00 до 21:00</p>
        </div>
      </div>
      <p className="footer__copyright">Учебный проект. Цены и характеристики условные.</p>
    </footer>
  )
}

export default Footer
