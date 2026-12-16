import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import './Layout.css'

// Общий каркас всех страниц: шапка, содержимое текущего маршрута и подвал
function Layout() {
  const { pathname } = useLocation()

  // При переходе на другую страницу возвращаем прокрутку в начало
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="layout">
      <Header />
      <main className="layout__main">
        <div className="container">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Layout
