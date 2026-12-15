import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import API from '../services/api'

const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(localStorage.getItem('access_token'))
  const [refreshToken, setRefreshToken] = useState(localStorage.getItem('refresh_token'))
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('airbooking_user')) } catch { return null }
  })

  const login = (tokens, userData = null) => {
    localStorage.setItem('access_token', tokens.access)
    localStorage.setItem('refresh_token', tokens.refresh)
    if (userData) localStorage.setItem('airbooking_user', JSON.stringify(userData))
    setAccessToken(tokens.access)
    setRefreshToken(tokens.refresh)
    setUser(userData)
  }

  const updateUser = (updates) => {
    setUser(current => {
      const next = { ...(current || {}), ...updates }
      localStorage.setItem('airbooking_user', JSON.stringify(next))
      return next
    })
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('airbooking_user')
    setAccessToken(null)
    setRefreshToken(null)
    setUser(null)
  }

  useEffect(() => {
    const handleLogout = () => logout()
    window.addEventListener('auth:logout', handleLogout)
    return () => window.removeEventListener('auth:logout', handleLogout)
  }, [])

  const value = useMemo(() => ({
    accessToken, refreshToken, user, login, updateUser, logout,
    isAuthenticated: Boolean(accessToken),
    isAdmin: Boolean(user?.is_staff || user?.is_superuser)
  }), [accessToken, refreshToken, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
