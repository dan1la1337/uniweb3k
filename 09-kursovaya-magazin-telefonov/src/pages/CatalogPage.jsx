import { useSearchParams } from 'react-router-dom'
import { getPhones } from 'api/phonesApi'
import { useApi } from 'hooks/useApi'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import { filterPhones, getBrands, getMemoryOptions } from 'utils/catalog'
import { pluralize } from 'utils/formatters'
import CatalogFilters from 'components/catalog/CatalogFilters'
import PhoneList from 'components/catalog/PhoneList'
import Button from 'components/ui/Button'
import Loader from 'components/ui/Loader'
import Message from 'components/ui/Message'
import './CatalogPage.css'

const filterNames = ['search', 'brand', 'os', 'minPrice', 'maxPrice', 'memory', 'sort']

function CatalogPage() {
  useDocumentTitle('Каталог')
  const { data: phones, error, isLoading, reload } = useApi(getPhones)

  // Фильтры хранятся в адресе страницы (?brand=Apple&sort=price-asc):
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
    const visiblePhones = filterPhones(phones, filters)

    content = (
      <div className="catalog-page__layout">
        <CatalogFilters
          filters={filters}
          brands={getBrands(phones)}
          memoryOptions={getMemoryOptions(phones)}
          onChange={handleFilterChange}
          onReset={handleReset}
        />
        <div className="catalog-page__results">
          {visiblePhones.length > 0 ? (
            <>
              <p className="catalog-page__count">
                Найдено: {visiblePhones.length}{' '}
                {pluralize(visiblePhones.length, ['телефон', 'телефона', 'телефонов'])}
              </p>
              <PhoneList phones={visiblePhones} />
            </>
          ) : (
            <Message
              title="Ничего не найдено"
              text="Под выбранные фильтры не подходит ни один телефон."
            >
              <Button onClick={handleReset}>Сбросить фильтры</Button>
            </Message>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <h1 className="page__title">Каталог телефонов</h1>
      <p className="page__subtitle">
        Цена зависит от объёма памяти, на карточке указана минимальная.
      </p>
      {content}
    </div>
  )
}

export default CatalogPage
