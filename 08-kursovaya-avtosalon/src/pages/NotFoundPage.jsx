import { useLocation } from 'react-router-dom'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import Button from 'components/ui/Button'
import Message from 'components/ui/Message'

// Страница для любого адреса, которого нет в списке маршрутов (path="*")
function NotFoundPage() {
  useDocumentTitle('Страница не найдена')
  const location = useLocation()

  return (
    <div className="page">
      <Message
        type="error"
        title="404 — страница не найдена"
        text={`По адресу ${location.pathname} ничего нет.`}
      >
        <Button to="/">На главную</Button>
        <Button to="/catalog" variant="secondary">
          В каталог
        </Button>
      </Message>
    </div>
  )
}

export default NotFoundPage
