import { useState } from 'react'
import CarCard from 'components/CarCard'
import StatusMessage from 'components/StatusMessage'
import { useCars } from 'hooks/useCars'
import './CatalogPage.css'

// Страница 1: каталог автомобилей с поиском по марке и модели
function CatalogPage() {
  const { cars, isLoading, error } = useCars()
  const [search, setSearch] = useState('')

  if (isLoading) return <StatusMessage text="Загрузка…" />
  if (error) return <StatusMessage type="error" text={error} />

  const foundCars = cars.filter((car) =>
    `${car.brand} ${car.model}`.toLowerCase().includes(search.trim().toLowerCase()),
  )

  return (
    <>
      <h1 className="page__title">Автомобили в наличии</h1>
      <input
        className="catalog-page__search"
        type="search"
        placeholder="Поиск по марке или модели"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {foundCars.length === 0 && <StatusMessage text="Ничего не найдено" />}

      <div className="catalog-page__list">
        {foundCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </>
  )
}

export default CatalogPage
