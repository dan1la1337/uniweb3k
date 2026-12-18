import { Navigate, Route, Routes } from 'react-router-dom'
import Header from 'components/Header'
import CatalogPage from 'pages/CatalogPage'
import TuningPage from 'pages/TuningPage'

// Две страницы: каталог и тюнинг выбранного автомобиля
function App() {
  return (
    <>
      <Header />
      <main className="page">
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/tuning/:carId" element={<TuningPage />} />
          {/* Любой другой адрес ведёт в каталог */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  )
}

export default App
