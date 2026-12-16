import { useId } from 'react'
import './FormField.css'

// Поле формы с подписью и текстом ошибки.
// type: любой тип input, а также textarea, select и checkbox.
// Для select варианты передаются в options: [{ value, label }].
function FormField({ label, type = 'text', error = '', options = [], value, ...rest }) {
  // Уникальный id связывает подпись и текст ошибки с полем
  const id = useId()
  const errorId = `${id}-error`
  const controlProps = {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    ...rest,
  }
  const controlClass = error
    ? 'form-field__control form-field__control--invalid'
    : 'form-field__control'

  let control
  if (type === 'checkbox') {
    control = (
      <label className="form-field__check">
        <input className="form-field__checkbox" type="checkbox" checked={value} {...controlProps} />
        <span className="form-field__check-text">{label}</span>
      </label>
    )
  } else if (type === 'textarea') {
    control = <textarea className={controlClass} rows="3" value={value} {...controlProps} />
  } else if (type === 'select') {
    control = (
      <select className={controlClass} value={value} {...controlProps}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    )
  } else {
    control = <input className={controlClass} type={type} value={value} {...controlProps} />
  }

  return (
    <div className="form-field">
      {type !== 'checkbox' && (
        <label className="form-field__label" htmlFor={id}>
          {label}
        </label>
      )}
      {control}
      {/* Место под ошибку есть всегда: если текст ошибки появится при уходе из поля,
          кнопка под формой не сдвинется и нажатие на неё не потеряется */}
      <p className="form-field__error" id={errorId}>
        {error}
      </p>
    </div>
  )
}

export default FormField
