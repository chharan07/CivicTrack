
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react'

import { api } from '../services/api'

const AuthContext = createContext(null)
const SESSION = 'civictrack_session'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION))
    } catch {
      return null
    }
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function checkSession() {
      const token = api.getToken()

      if (!token) {
        if (active) {
          setUser(null)
          localStorage.removeItem(SESSION)
          setLoading(false)
        }
        return
      }

      try {
        const currentUser = await api.getMe()

        if (active) {
          setUser(currentUser)
          localStorage.setItem(SESSION, JSON.stringify(currentUser))
        }
      } catch {
        api.logout()

        if (active) {
          setUser(null)
          localStorage.removeItem(SESSION)
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    checkSession()

    return () => {
      active = false
    }
  }, [])

  async function login(email, password) {
    const data = await api.login(email.trim(), password)
    const safeUser = data.user

    if (!safeUser) {
      throw new Error('Login response did not contain user details.')
    }

    setUser(safeUser)
    localStorage.setItem(SESSION, JSON.stringify(safeUser))

    return safeUser
  }

  async function register({ name, email, password }) {
    await api.register({ name, email, password })
    return login(email, password)
  }

  function logout() {
    api.logout()
    localStorage.removeItem(SESSION)
    setUser(null)
  }

  const value = useMemo(() => ({
    user,
    loading,
    login,
    register,
    logout
  }), [user, loading])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be inside AuthProvider')
  }

  return context
}
