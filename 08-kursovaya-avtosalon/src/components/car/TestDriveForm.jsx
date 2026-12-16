import { useState } from 'react'
import { createTestDrive } from 'api/ordersApi'
import { useAuth } from 'hooks/useAuth'
import { useForm } from 'hooks/useForm'
import { validateTestDrive } from 'utils/validators'
import FormField from 'components/ui/FormField'
import Form from 'components/ui/Form'
import Message from 'components/ui/Message'

// Форма записи на тест-драйв выбранного автомобиля
function TestDriveForm({ carId }) {
  const { user } = useAuth()
  const [isSent, setIsSent] = useState(false)

  const form = useForm({
    // Вошедшему пользователю имя и телефон подставляем из профиля
    initialValues: { name: user?.name ?? '', phone: user?.phone ?? '', date: '' },
    validate: validateTestDrive,
    onSubmit: async (values) => {
      await createTestDrive({ carId, ...values })
      setIsSent(true)
    },
  })

  if (isSent) {
    return (
      <Message
        type="success"
        title="Заявка принята"
        text="Менеджер позвонит вам и подтвердит время тест-драйва."
      />
    )
  }

  return (
    <Form
      onSubmit={form.handleSubmit}
      error={form.submitError}
      submitText="Записаться"
      isSubmitting={form.isSubmitting}
    >
      <FormField label="Имя" autoComplete="name" {...form.getFieldProps('name')} />
      <FormField
        label="Телефон"
        type="tel"
        autoComplete="tel"
        placeholder="+7 900 000-00-00"
        {...form.getFieldProps('phone')}
      />
      <FormField label="Желаемая дата" type="date" {...form.getFieldProps('date')} />
    </Form>
  )
}

export default TestDriveForm
