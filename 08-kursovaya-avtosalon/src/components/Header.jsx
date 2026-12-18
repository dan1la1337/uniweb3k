import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <Link className="header__logo" to="/">
          Мотор
        </Link>
        <p className="header__text">Автосалон с тюнингом</p>
      </div>
    </header>
  )
}

export default Header
