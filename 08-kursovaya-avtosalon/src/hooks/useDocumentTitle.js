import { useEffect } from 'react'

// Меняет заголовок вкладки браузера, пока страница открыта
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Мотор-Ателье` : 'Мотор-Ателье — автосалон с тюнингом'
  }, [title])
}
