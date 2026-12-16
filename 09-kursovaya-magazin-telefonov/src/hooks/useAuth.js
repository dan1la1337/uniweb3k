import { useContext } from 'react'
import { AuthContext } from 'store/AuthContext'

// Доступ к данным авторизации из любого компонента
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth можно вызывать только внутри AuthProvider')
  return context
}
