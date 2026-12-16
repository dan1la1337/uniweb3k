import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__column">
          <p className="footer__title">Мотор-Ателье</p>
          <p className="footer__text">Автосалон с собственным тюнинг-центром.</p>
        </div>

        <div className="footer__column">
          <p className="footer__title">Разделы</p>
          <Link className="footer__link" to="/catalog">
            Каталог автомобилей
          </Link>
          <Link className="footer__link" to="/about">
            О салоне
          </Link>
          <Link className="footer__link" to="/profile">
            Личный кабинет
          </Link>
        </div>

        <div className="footer__column">
          <p className="footer__title">Контакты</p>
          <a className="footer__link" href="tel:+78310000000">
            +7 (831) 000-00-00
          </a>
          <p className="footer__text">Нижний Новгород, ул. Примерная, 1</p>
          <p className="footer__text">Ежедневно с 9:00 до 21:00</p>
        </div>
      </div>
      <p className="footer__copyright">Учебный проект. Цены и характеристики условные.</p>
    </footer>
  )
}

export default Footer
