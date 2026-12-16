import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from 'hooks/useAuth'
import { useDocumentTitle } from 'hooks/useDocumentTitle'
import { useForm } from 'hooks/useForm'
import { validateLogin } from 'utils/validators'
import Card from 'components/ui/Card'
import Form from 'components/ui/Form'
import FormField from 'components/ui/FormField'
import './AuthPage.css'

function LoginPage() {
  useDocumentTitle('Вход')
  const { isAuthenticated, login } = useAuth()

  // ProtectedRoute кладёт в state адрес страницы, с которой пользователя отправили на вход
  const location = useLocation()
  const from = location.state?.from ?? '/profile'

  const form = useForm({
    initialValues: { email: '', password: '' },
    validate: validateLogin,
    onSubmit: login,
  })

  // После входа isAuthenticated становится true, и пользователь возвращается туда, куда шёл
  if (isAuthenticated) {
    return <Navigate to={from} replace />
  }

  return (
    <div className="page page--narrow auth-page">
      <h1 className="page__title">Вход</h1>
      <Card>
        <Form
          onSubmit={form.handleSubmit}
          error={form.submitError}
          submitText="Войти"
          isSubmitting={form.isSubmitting}
        >
          <FormField
            label="Электронная почта"
            type="email"
            autoComplete="email"
            {...form.getFieldProps('email')}
          />
          <FormField
            label="Пароль"
            type="password"
            autoComplete="current-password"
            {...form.getFieldProps('password')}
          />
        </Form>
        <p className="auth-page__hint">Демо-доступ: demo@motor-atelier.ru, пароль demo1234</p>
        <p className="auth-page__text">
          Нет аккаунта?{' '}
          <Link className="auth-page__link" to="/register" state={location.state}>
            Зарегистрироваться
          </Link>
        </p>
      </Card>
    </div>
  )
}

export default LoginPage
