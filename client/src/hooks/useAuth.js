import { useCallback } from 'react'
import useAuthStore from '../store/authStore'

const API = '/api'

export function useAuth() {
  const { login, logout, setUser } = useAuthStore()

  const register = useCallback(async ({ username, email, password }) => {
    const res = await fetch(`${API}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Registration failed')
    login(data.user, data.token)
    return data
  }, [login])

  const loginUser = useCallback(async ({ email, password }) => {
    const res = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Login failed')
    login(data.user, data.token)
    return data
  }, [login])

  const logoutUser = useCallback(() => {
    logout()
  }, [logout])

  const fetchProfile = useCallback(async (username, token) => {
    const res = await fetch(`${API}/users/${username}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    if (!res.ok) throw new Error('Failed to fetch profile')
    return res.json()
  }, [])

  return { register, login: loginUser, logout: logoutUser, fetchProfile }
}

export default useAuth
