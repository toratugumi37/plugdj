import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import { login as apiLogin, register as apiRegister } from '../api/auth'

export default function useAuth() {
  const { setTokens, logout: storeLogout, username, accessToken } = useAuthStore()
  const navigate = useNavigate()

  const login = useCallback(async (email, password) => {
    const data = await apiLogin(email, password)
    setTokens(data.accessToken, data.refreshToken, data.username)
    navigate('/')
  }, [setTokens, navigate])

  const register = useCallback(async (username, email, password) => {
    const data = await apiRegister(username, email, password)
    setTokens(data.accessToken, data.refreshToken, data.username)
    navigate('/')
  }, [setTokens, navigate])

  const logout = useCallback(() => {
    storeLogout()
    navigate('/login')
  }, [storeLogout, navigate])

  return { login, register, logout, username, isLoggedIn: !!accessToken }
}
