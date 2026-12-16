import FormField from 'components/ui/FormField'
import Button from 'components/ui/Button'
import { BODY_TYPES } from 'utils/formatters'
import './CatalogFilters.css'

const bodyOptions = [
  { value: '', label: 'Любой' },
  ...Object.entries(BODY_TYPES).map(([value, label]) => ({ value, label })),
]

const priceOptions = [
  { value: '', label: 'Любая' },
  { value: '2000000', label: 'до 2 000 000 ₽' },
  { value: '3000000', label: 'до 3 000 000 ₽' },
  { value: '5000000', label: 'до 5 000 000 ₽' },
]

const sortOptions = [
  { value: '', label: 'По умолчанию' },
  { value: 'price-asc', label: 'Сначала дешевле' },
  { value: 'price-desc', label: 'Сначала дороже' },
  { value: 'power-desc', label: 'Сначала мощнее' },
]

// Фильтры каталога. Своего состояния у компонента нет: значения приходят из страницы,
// а об изменениях он сообщает через onChange(имя, значение).
function CatalogFilters({ filters, brands, onChange, onReset }) {
  const brandOptions = [
    { value: '', label: 'Любая' },
    ...brands.map((brand) => ({ value: brand, label: brand })),
  ]

  function handleChange(event) {
    const { name, type, value, checked } = event.target
    onChange(name, type === 'checkbox' ? (checked ? '1' : '') : value)
  }

  return (
    <form className="catalog-filters" onSubmit={(event) => event.preventDefault()}>
      <FormField
        label="Поиск по названию"
        type="search"
        name="search"
        placeholder="Например, Camry"
        value={filters.search}
        onChange={handleChange}
      />
      <FormField
        label="Марка"
        type="select"
        name="brand"
        options={brandOptions}
        value={filters.brand}
        onChange={handleChange}
      />
      <FormField
        label="Кузов"
        type="select"
        name="body"
        options={bodyOptions}
        value={filters.body}
        onChange={handleChange}
      />
      <FormField
        label="Цена"
        type="select"
        name="maxPrice"
        options={priceOptions}
        value={filters.maxPrice}
        onChange={handleChange}
      />
      <FormField
        label="Сортировка"
        type="select"
        name="sort"
        options={sortOptions}
        value={filters.sort}
        onChange={handleChange}
      />
      <FormField
        label="Только в наличии"
        type="checkbox"
        name="inStock"
        value={filters.inStock === '1'}
        onChange={handleChange}
      />
      <div className="catalog-filters__actions">
        <Button variant="secondary" fullWidth onClick={onReset}>
          Сбросить
        </Button>
      </div>
    </form>
  )
}

export default CatalogFilters
