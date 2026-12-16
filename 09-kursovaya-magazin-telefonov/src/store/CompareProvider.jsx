import { CompareContext } from './CompareContext'
import { useLocalStorage } from 'hooks/useLocalStorage'
import { STORAGE_KEYS } from 'utils/storage'

const MAX_COMPARE = 3

function CompareProvider({ children }) {
  // Храним только id: характеристики берём из каталога, так они всегда актуальны
  const [ids, setIds] = useLocalStorage(STORAGE_KEYS.compare, [])

  function addToCompare(phoneId) {
    setIds((current) =>
      current.includes(phoneId) || current.length >= MAX_COMPARE ? current : [...current, phoneId],
    )
  }

  function removeFromCompare(phoneId) {
    setIds((current) => current.filter((id) => id !== phoneId))
  }

  function clearCompare() {
    setIds([])
  }

  const value = {
    ids,
    isFull: ids.length >= MAX_COMPARE,
    maxCount: MAX_COMPARE,
    isInCompare: (phoneId) => ids.includes(phoneId),
    addToCompare,
    removeFromCompare,
    clearCompare,
  }

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
}

export default CompareProvider
