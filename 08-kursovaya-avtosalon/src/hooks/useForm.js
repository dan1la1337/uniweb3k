import { useState } from 'react'

// Общая логика форм: значения полей, ошибки, отметки «поле трогали», отправка.
// validate(values) возвращает объект ошибок, onSubmit(values) выполняет отправку.
export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  // Ошибки вычисляются из значений при каждом рендере, отдельное состояние для них не нужно
  const errors = validate(values)

  function handleChange(event) {
    const { name, type, value, checked } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setSubmitError('')
  }

  function handleBlur(event) {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    // Показываем ошибки во всех полях, даже если пользователь их не открывал
    setTouched(Object.fromEntries(Object.keys(initialValues).map((name) => [name, true])))
    if (Object.keys(errors).length > 0) return

    setIsSubmitting(true)
    setSubmitError('')
    try {
      await onSubmit(values)
    } catch (error) {
      setSubmitError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  function reset() {
    setValues(initialValues)
    setTouched({})
  }

  // Ошибку показываем только после того, как пользователь вышел из поля
  function getError(name) {
    return touched[name] ? (errors[name] ?? '') : ''
  }

  // Набор пропсов для компонента FormField
  function getFieldProps(name) {
    return {
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      error: getError(name),
    }
  }

  return { values, isSubmitting, submitError, handleSubmit, getFieldProps, reset }
}
