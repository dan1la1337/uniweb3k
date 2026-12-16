import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from 'hooks/useAuth'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import { useForm } from 'hooks/useForm'
import { validateRegister } from 'utils/validators'
import Card from 'components/ui/Card'
import Form from 'components/ui/Form'
import FormField from 'components/ui/FormField'
import './AuthPage.css'

function RegisterPage() {
  useDocumentTitle('Регистрация')
  const { isAuthenticated, register } = useAuth()
  const location = useLocation()
  const from = location.state?.from ?? '/profile'

  const form = useForm({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      passwordRepeat: '',
      agree: false,
    },
    validate: validateRegister,
    onSubmit: register,
  })

  if (isAuthenticated) {
    return <Navigate to={from} replace />
  }

  return (
    <div className="page page--narrow auth-page">
      <h1 className="page__title">Регистрация</h1>
      <Card>
        <Form
          onSubmit={form.handleSubmit}
          error={form.submitError}
          submitText="Зарегистрироваться"
          isSubmitting={form.isSubmitting}
        >
          <FormField label="Имя и фамилия" autoComplete="name" {...form.getFieldProps('name')} />
          <FormField
            label="Электронная почта"
            type="email"
            autoComplete="email"
            {...form.getFieldProps('email')}
          />
          <FormField
            label="Телефон"
            type="tel"
            autoComplete="tel"
            placeholder="+7 900 000-00-00"
            {...form.getFieldProps('phone')}
          />
          <FormField
            label="Пароль (от 8 символов, буквы и цифры)"
            type="password"
            autoComplete="new-password"
            {...form.getFieldProps('password')}
          />
          <FormField
            label="Повторите пароль"
            type="password"
            autoComplete="new-password"
            {...form.getFieldProps('passwordRepeat')}
          />
          <FormField
            label="Согласен на обработку персональных данных"
            type="checkbox"
            {...form.getFieldProps('agree')}
          />
        </Form>
        <p className="auth-page__text">
          Уже есть аккаунт?{' '}
          <Link className="auth-page__link" to="/login" state={location.state}>
            Войти
          </Link>
        </p>
      </Card>
    </div>
  )
}

export default RegisterPage
