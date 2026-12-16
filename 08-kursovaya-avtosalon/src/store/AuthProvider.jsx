import { useEffect, useState } from 'react'
import * as authApi from 'api/authApi'
import { AuthContext } from './AuthContext'
import { STORAGE_KEYS, readStorage, removeStorage, writeStorage } from 'utils/storage'

function AuthProvider({ children }) {
  const [token, setToken] = useState(() => readStorage(STORAGE_KEYS.token, null))
  const [user, setUser] = useState(null)
  // Пока идёт проверка сохранённого токена, защищённые страницы ждут и не отправляют на вход
  const [isChecking, setIsChecking] = useState(token !== null)

  // После перезагрузки страницы в localStorage есть токен, а данных пользователя нет:
  // запрашиваем профиль по токену
  useEffect(() => {
    if (!token || user) return

    let ignore = false

    async function restoreSession() {
      try {
        const profile = await authApi.getProfile(token)
        if (!ignore) setUser(profile)
      } catch {
        // Токен устарел: удаляем его, пользователь считается гостем
        if (!ignore) {
          removeStorage(STORAGE_KEYS.token)
          setToken(null)
        }
      } finally {
        if (!ignore) setIsChecking(false)
      }
    }

    restoreSession()

    return () => {
      ignore = true
    }
  }, [token, user])

  function saveSession(session) {
    writeStorage(STORAGE_KEYS.token, session.token)
    setToken(session.token)
    setUser(session.user)
  }

  async function login(credentials) {
    saveSession(await authApi.login(credentials))
  }

  async function register(userData) {
    saveSession(await authApi.register(userData))
  }

  function logout() {
    authApi.logout(token)
    removeStorage(STORAGE_KEYS.token)
    setToken(null)
    setUser(null)
  }

  const value = { user, token, isChecking, isAuthenticated: user !== null, login, register, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
