import './Message.css'

// Сообщение для пользователя: ошибка, пустой результат или успех.
// В children передаются кнопки действий, например «Повторить».
// type: error | empty | success
function Message({ type = 'empty', title, text, children }) {
  return (
    <div className={`message message--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <h2 className="message__title">{title}</h2>
      {text && <p className="message__text">{text}</p>}
      {children && <div className="message__actions">{children}</div>}
    </div>
  )
}

export default Message
