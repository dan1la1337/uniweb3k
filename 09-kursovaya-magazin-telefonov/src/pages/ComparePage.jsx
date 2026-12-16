import { getPhones } from 'api/phonesApi'
import { useApi } from 'hooks/useApi'
import { useCompare } from 'hooks/useCompare'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import CompareTable from 'components/compare/CompareTable'
import Button from 'components/ui/Button'
import Loader from 'components/ui/Loader'
import Message from 'components/ui/Message'
import './ComparePage.css'

function ComparePage() {
  useDocumentTitle('Сравнение')
  const { ids, maxCount, removeFromCompare, clearCompare } = useCompare()
  const { data: allPhones, error, isLoading, reload } = useApi(getPhones)

  let content
  if (ids.length === 0) {
    // Список пуст — каталог для таблицы не нужен
    content = (
      <Message
        title="Список сравнения пуст"
        text={`Откройте страницу телефона и нажмите «Сравнить». Можно выбрать до ${maxCount} моделей.`}
      >
        <Button to="/catalog">Перейти в каталог</Button>
      </Message>
    )
  } else if (isLoading) {
    content = <Loader text="Загружаем характеристики…" />
  } else if (error) {
    content = (
      <Message type="error" title="Не удалось загрузить характеристики" text={error.message}>
        <Button onClick={reload}>Повторить</Button>
      </Message>
    )
  } else {
    // Порядок столбцов — порядок добавления в сравнение
    const phones = ids.map((id) => allPhones.find((phone) => phone.id === id)).filter(Boolean)

    content = (
      <>
        <CompareTable phones={phones} onRemove={removeFromCompare} />
        <div className="compare-page__footer">
          <p className="compare-page__legend">
            <span className="compare-page__marker" /> лучшее значение в строке
          </p>
          <div className="compare-page__actions">
            {ids.length < maxCount && (
              <Button to="/catalog" variant="secondary">
                Добавить телефон
              </Button>
            )}
            <Button variant="danger" onClick={clearCompare}>
              Очистить сравнение
            </Button>
          </div>
        </div>
      </>
    )
  }

  return (
    <div className="page">
      <h1 className="page__title">Сравнение телефонов</h1>
      <p className="page__subtitle">
        Выбрано {ids.length} из {maxCount}
      </p>
      {content}
    </div>
  )
}

export default ComparePage
