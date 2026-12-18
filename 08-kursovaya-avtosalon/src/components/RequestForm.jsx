import { useState } from 'react'
import { validateRequest } from 'utils/validateRequest'
import './RequestForm.css'

// Форма заявки на покупку автомобиля с выбранным тюнингом
function RequestForm() {
  const [values, setValues] = useState({ name: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [isSent, setIsSent] = useState(false)

  // Одна функция для всех полей: имя поля берём из атрибута name
  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validateRequest(values)
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setIsSent(true)
    }
  }

  if (isSent) {
    return <p className="request-form__success">Спасибо, {values.name}! Мы позвоним вам.</p>
  }

  return (
    <form className="request-form" onSubmit={handleSubmit} noValidate>
      <h2 className="request-form__title">Заявка</h2>

      <label className="request-form__label" htmlFor="name">
        Имя
      </label>
      <input
        className="request-form__input"
        id="name"
        name="name"
        value={values.name}
        onChange={handleChange}
      />
      {errors.name && <p className="request-form__error">{errors.name}</p>}

      <label className="request-form__label" htmlFor="phone">
        Телефон
      </label>
      <input
        className="request-form__input"
        id="phone"
        name="phone"
        type="tel"
        placeholder="+7 900 000-00-00"
        value={values.phone}
        onChange={handleChange}
      />
      {errors.phone && <p className="request-form__error">{errors.phone}</p>}

      <button className="request-form__button" type="submit">
        Отправить заявку
      </button>
    </form>
  )
}

export default RequestForm
