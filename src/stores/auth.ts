import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, AuthState } from '../types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const isLoading = ref(true)

  const isAuthenticated = computed(() => !!user.value)

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      isLoading.value = true
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock authentication - in real app, this would be an API call
      if (email === 'admin@ticketmanager.com' && password === 'admin123') {
        const userData: User = {
          id: '1',
          email,
          name: 'Admin User',
          role: 'admin',
          createdAt: new Date().toISOString(),
        }
        
        localStorage.setItem('ticketManagerUser', JSON.stringify(userData))
        user.value = userData
        return true
      } else if (email === 'user@ticketmanager.com' && password === 'user123') {
        const userData: User = {
          id: '2',
          email,
          name: 'Regular User',
          role: 'user',
          createdAt: new Date().toISOString(),
        }
        
        localStorage.setItem('ticketManagerUser', JSON.stringify(userData))
        user.value = userData
        return true
      } else {
        return false
      }
    } catch (error) {
      console.error('Login error:', error)
      return false
    } finally {
      isLoading.value = false
    }
  }

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      isLoading.value = true
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock registration - in real app, this would be an API call
      const userData: User = {
        id: Date.now().toString(),
        email,
        name,
        role: 'user',
        createdAt: new Date().toISOString(),
      }
      
      localStorage.setItem('ticketManagerUser', JSON.stringify(userData))
      user.value = userData
      return true
    } catch (error) {
      console.error('Registration error:', error)
      return false
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    localStorage.removeItem('ticketManagerUser')
    user.value = null
  }

  const checkAuth = () => {
    try {
      const userData = localStorage.getItem('ticketManagerUser')
      if (userData) {
        user.value = JSON.parse(userData)
      }
    } catch (error) {
      console.error('Error checking auth:', error)
    } finally {
      isLoading.value = false
    }
  }

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    register,
    logout,
    checkAuth
  }
})
