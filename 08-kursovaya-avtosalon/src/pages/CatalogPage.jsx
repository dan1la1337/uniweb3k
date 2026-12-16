import { useSearchParams } from 'react-router-dom'
import { getCars } from 'api/carsApi'
import { useApi } from 'hooks/useApi'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import { filterCars, getBrands } from 'utils/catalog'
import { pluralize } from 'utils/formatters'
import CatalogFilters from 'components/catalog/CatalogFilters'
import CarList from 'components/catalog/CarList'
import Button from 'components/ui/Button'
import Loader from 'components/ui/Loader'
import Message from 'components/ui/Message'

const filterNames = ['search', 'brand', 'body', 'maxPrice', 'sort', 'inStock']

function CatalogPage() {
  useDocumentTitle('Каталог')
  const { data: cars, error, isLoading, reload } = useApi(getCars)

  // Фильтры хранятся в адресе страницы (?brand=Kia&sort=price-asc):
  // ссылкой с фильтрами можно поделиться, а кнопка «Назад» возвращает прежний набор
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = Object.fromEntries(
    filterNames.map((name) => [name, searchParams.get(name) ?? '']),
  )

  function handleFilterChange(name, value) {
    const nextParams = new URLSearchParams(searchParams)
    if (value) nextParams.set(name, value)
    else nextParams.delete(name)
    // replace: каждая набранная буква не создаёт новую запись в истории браузера
    setSearchParams(nextParams, { replace: true })
  }

  function handleReset() {
    setSearchParams({}, { replace: true })
  }

  let content
  if (isLoading) {
    content = <Loader text="Загружаем каталог…" />
  } else if (error) {
    content = (
      <Message type="error" title="Не удалось загрузить каталог" text={error.message}>
        <Button onClick={reload}>Повторить</Button>
      </Message>
    )
  } else {
    const visibleCars = filterCars(cars, filters)

    content = (
      <>
        <CatalogFilters
          filters={filters}
          brands={getBrands(cars)}
          onChange={handleFilterChange}
          onReset={handleReset}
        />
        {visibleCars.length > 0 ? (
          <>
            <p className="page__subtitle">
              Найдено: {visibleCars.length}{' '}
              {pluralize(visibleCars.length, ['автомобиль', 'автомобиля', 'автомобилей'])}
            </p>
            <CarList cars={visibleCars} />
          </>
        ) : (
          <Message
            title="Ничего не найдено"
            text="Под выбранные фильтры не подходит ни один автомобиль."
          >
            <Button onClick={handleReset}>Сбросить фильтры</Button>
          </Message>
        )}
      </>
    )
  }

  return (
    <div className="page">
      <h1 className="page__title">Каталог автомобилей</h1>
      <p className="page__subtitle">Любой автомобиль можно доработать в конфигураторе тюнинга.</p>
      {content}
    </div>
  )
}

export default CatalogPage
