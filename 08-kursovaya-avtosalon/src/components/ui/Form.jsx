import Button from './Button'
import './Form.css'

// Каркас формы: поля (children), общая ошибка отправки и кнопка.
// Поля и проверку значений задаёт страница, здесь только общая разметка.
function Form({ children, onSubmit, error = '', submitText, isSubmitting = false }) {
  return (
    // noValidate отключает подсказки браузера: ошибки показывает FormField
    <form className="form" onSubmit={onSubmit} noValidate>
      {children}

      {error && (
        <p className="form__error" role="alert">
          {error}
        </p>
      )}

      <Button type="submit" fullWidth disabled={isSubmitting}>
        {isSubmitting ? 'Отправляем…' : submitText}
      </Button>
    </form>
  )
}

export default Form
