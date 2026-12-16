import { useState } from 'react'
import { addReview } from 'api/reviewsApi'
import { useForm } from 'hooks/useForm'
import { validateReview } from 'utils/validators'
import Form from 'components/ui/Form'
import FormField from 'components/ui/FormField'
import './ReviewForm.css'

const ratingOptions = [
  { value: '', label: 'Выберите оценку' },
  { value: '5', label: '5 — отлично' },
  { value: '4', label: '4 — хорошо' },
  { value: '3', label: '3 — нормально' },
  { value: '2', label: '2 — плохо' },
  { value: '1', label: '1 — очень плохо' },
]

// Форма отзыва. После сохранения сообщает странице через onAdded, чтобы та обновила список.
function ReviewForm({ phoneId, onAdded }) {
  const [isSent, setIsSent] = useState(false)

  const form = useForm({
    initialValues: { name: '', rating: '', text: '' },
    validate: validateReview,
    onSubmit: async (values) => {
      await addReview(phoneId, values)
      form.reset()
      setIsSent(true)
      onAdded()
    },
  })

  return (
    <>
      {isSent && (
        <p className="review-form__success" role="status">
          Спасибо! Отзыв опубликован.
        </p>
      )}
      <Form
        onSubmit={form.handleSubmit}
        error={form.submitError}
        submitText="Оставить отзыв"
        isSubmitting={form.isSubmitting}
      >
        <FormField label="Ваше имя" autoComplete="given-name" {...form.getFieldProps('name')} />
        <FormField
          label="Оценка"
          type="select"
          options={ratingOptions}
          {...form.getFieldProps('rating')}
        />
        <FormField label="Отзыв" type="textarea" {...form.getFieldProps('text')} />
      </Form>
    </>
  )
}

export default ReviewForm
