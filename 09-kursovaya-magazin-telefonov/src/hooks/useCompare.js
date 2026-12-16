import { useContext } from 'react'
import { CompareContext } from 'store/CompareContext'

// Доступ к списку сравнения из любого компонента
export function useCompare() {
  const context = useContext(CompareContext)
  if (!context) throw new Error('useCompare можно вызывать только внутри CompareProvider')
  return context
}
