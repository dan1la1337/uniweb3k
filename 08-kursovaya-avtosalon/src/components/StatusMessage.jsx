import './StatusMessage.css'

// Сообщение о загрузке или ошибке. type: 'info' или 'error'.
function StatusMessage({ type = 'info', text }) {
  return <p className={`status-message status-message--${type}`}>{text}</p>
}

export default StatusMessage
