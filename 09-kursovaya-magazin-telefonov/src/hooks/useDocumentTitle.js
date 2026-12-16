import { useEffect } from 'react'

// Меняет заголовок вкладки браузера, пока страница открыта
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Сота` : 'Сота — магазин сотовых телефонов'
  }, [title])
}
