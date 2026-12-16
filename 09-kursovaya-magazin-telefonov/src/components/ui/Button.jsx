import { Link } from 'react-router-dom'
import './Button.css'

// Кнопка. Если передан пропс to, рисуется ссылка с видом кнопки.
// variant: primary | secondary | accent | danger
function Button({
  children,
  variant = 'primary',
  fullWidth = false,
  to,
  type = 'button',
  ...rest
}) {
  const className = ['button', `button--${variant}`, fullWidth ? 'button--full' : '']
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link className={className} to={to} {...rest}>
        {children}
      </Link>
    )
  }

  return (
    <button className={className} type={type} {...rest}>
      {children}
    </button>
  )
}

export default Button
