import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from 'hooks/useAuth'
import { useCart } from 'hooks/useCart'
import { useCompare } from 'hooks/useCompare'
import './Header.css'

const links = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/about', label: 'О магазине' },
]

// NavLink сам сообщает, совпадает ли ссылка с текущим адресом.
// end у главной: иначе ссылка «/» была бы активной на любой странице.
function getLinkClass({ isActive }) {
  return isActive ? 'header__link header__link--active' : 'header__link'
}

function Header() {
  // Открыто ли меню на узком экране
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, isAuthenticated } = useAuth()
  const { count } = useCart()
  const { ids } = useCompare()

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="container header__inner">
        <Link className="header__logo" to="/" onClick={closeMenu}>
          <svg className="header__logo-icon" viewBox="0 0 32 32" aria-hidden="true">
            <path className="header__logo-hex" d="M16 1.5 28.5 8.75v14.5L16 30.5 3.5 23.25V8.75z" />
            <rect className="header__logo-phone" x="11" y="8" width="10" height="16" rx="2.5" />
          </svg>
          Сота
        </Link>

        <button
          className={isMenuOpen ? 'header__burger header__burger--open' : 'header__burger'}
          type="button"
          aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isMenuOpen}
          aria-controls="main-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="header__burger-line" />
          <span className="header__burger-line" />
          <span className="header__burger-line" />
        </button>

        <nav
          className={isMenuOpen ? 'header__nav header__nav--open' : 'header__nav'}
          id="main-menu"
          aria-label="Основное меню"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              className={getLinkClass}
              to={link.to}
              end={link.to === '/'}
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}

          <NavLink className={getLinkClass} to="/compare" onClick={closeMenu}>
            Сравнение
            <span className="header__badge">{ids.length}</span>
          </NavLink>

          <NavLink className={getLinkClass} to="/cart" onClick={closeMenu}>
            Корзина
            <span className="header__badge header__badge--accent">{count}</span>
          </NavLink>

          {isAuthenticated ? (
            <NavLink className={getLinkClass} to="/profile" onClick={closeMenu}>
              {user.name}
            </NavLink>
          ) : (
            <NavLink className="header__login" to="/login" onClick={closeMenu}>
              Войти
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
