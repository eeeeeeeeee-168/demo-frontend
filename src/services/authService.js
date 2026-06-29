import apiClient from './api'

export const authService = {
  async login(email, password) {
    try {
      const response = await apiClient.post('/auth/login', { email, password })
      if (response.data.token) {
        localStorage.setItem('token', response.data.token)
      }
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Login failed' }
    }
  },

  async register(name, email, password) {
    try {
      const response = await apiClient.post('/auth/register', { name, email, password })
      if (response.data.token) {
        localStorage.setItem('token', response.data.token)
      }
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Registration failed' }
    }
  },

  async logout() {
    try {
      await apiClient.post('/auth/logout')
      localStorage.removeItem('token')
    } catch (error) {
      localStorage.removeItem('token')
      throw error
    }
  },

  async getCurrentUser() {
    try {
      const response = await apiClient.get('/auth/me')
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch user' }
    }
  },

  async refreshToken() {
    try {
      const response = await apiClient.post('/auth/refresh')
      if (response.data.token) {
        localStorage.setItem('token', response.data.token)
      }
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Token refresh failed' }
    }
  }
}

export default authService
