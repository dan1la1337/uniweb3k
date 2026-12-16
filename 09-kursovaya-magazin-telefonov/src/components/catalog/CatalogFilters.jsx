import FormField from 'components/ui/FormField'
import Button from 'components/ui/Button'
import { formatMemory, OS_NAMES } from 'utils/formatters'
import './CatalogFilters.css'

const osOptions = [
  { value: '', label: 'Любая' },
  ...Object.entries(OS_NAMES).map(([value, label]) => ({ value, label })),
]

const sortOptions = [
  { value: '', label: 'По умолчанию' },
  { value: 'price-asc', label: 'Сначала дешевле' },
  { value: 'price-desc', label: 'Сначала дороже' },
  { value: 'rating', label: 'По оценке' },
]

// Фильтры каталога. Своего состояния у компонента нет: значения приходят из страницы,
// а об изменениях он сообщает через onChange(имя, значение).
function CatalogFilters({ filters, brands, memoryOptions, onChange, onReset }) {
  const brandOptions = [
    { value: '', label: 'Все марки' },
    ...brands.map((brand) => ({ value: brand, label: brand })),
  ]
  const memorySelectOptions = [
    { value: '', label: 'Любая' },
    ...memoryOptions.map((gb) => ({ value: String(gb), label: formatMemory(gb) })),
  ]

  function handleChange(event) {
    onChange(event.target.name, event.target.value)
  }

  return (
    <form className="catalog-filters" onSubmit={(event) => event.preventDefault()}>
      <h2 className="catalog-filters__title">Фильтры</h2>
      <FormField
        label="Поиск по названию"
        type="search"
        name="search"
        placeholder="Например, Galaxy"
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
        label="Система"
        type="select"
        name="os"
        options={osOptions}
        value={filters.os}
        onChange={handleChange}
      />
      <div className="catalog-filters__row">
        <FormField
          label="Цена от, ₽"
          type="number"
          name="minPrice"
          min="0"
          step="1000"
          placeholder="0"
          value={filters.minPrice}
          onChange={handleChange}
        />
        <FormField
          label="до, ₽"
          type="number"
          name="maxPrice"
          min="0"
          step="1000"
          placeholder="∞"
          value={filters.maxPrice}
          onChange={handleChange}
        />
      </div>
      <FormField
        label="Встроенная память"
        type="select"
        name="memory"
        options={memorySelectOptions}
        value={filters.memory}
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
      <div className="catalog-filters__actions">
        <Button variant="secondary" fullWidth onClick={onReset}>
          Сбросить
        </Button>
      </div>
    </form>
  )
}

export default CatalogFilters
