import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from 'hooks/useAuth'
import { useCart } from 'hooks/useCart'
import './Header.css'

const links = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/about', label: 'О салоне' },
]

// NavLink сам сообщает, совпадает ли ссылка с текущим адресом
function getLinkClass({ isActive }) {
  return isActive ? 'header__link header__link--active' : 'header__link'
}

function Header() {
  // Открыто ли меню на узком экране
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, isAuthenticated } = useAuth()
  const { items } = useCart()

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="container header__inner">
        <Link className="header__logo" to="/" onClick={closeMenu}>
          Мотор<span className="header__logo-accent">Ателье</span>
        </Link>

        <button
          className="header__toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="main-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? 'Закрыть' : 'Меню'}
        </button>

        <nav
          className={isMenuOpen ? 'header__nav header__nav--open' : 'header__nav'}
          id="main-menu"
          aria-label="Основное меню"
        >
          {links.map((link) => (
            <NavLink key={link.to} className={getLinkClass} to={link.to} onClick={closeMenu}>
              {link.label}
            </NavLink>
          ))}

          <NavLink className={getLinkClass} to="/cart" onClick={closeMenu}>
            Корзина
            {items.length > 0 && <span className="header__badge">{items.length}</span>}
          </NavLink>

          {isAuthenticated ? (
            <NavLink className={getLinkClass} to="/profile" onClick={closeMenu}>
              {user.name}
            </NavLink>
          ) : (
            <NavLink className={getLinkClass} to="/login" onClick={closeMenu}>
              Войти
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
