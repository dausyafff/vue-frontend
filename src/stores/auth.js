import {ref, computed} from 'vue'
import {defineStore} from 'pinia'
import api from '../api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token'))
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))

  const isLoggedIn = computed( () => !!token.value)

  async function login(email, password) {
    const response = await api.post('/login', { email, password })
    console.log('RESPON LOGIN:', response.data)

    const newToken = response.data.token
    if (!newToken) {
      throw new Error('Token tidak ditemukan di respons: ' + JSON.stringify(response.data))
    }

    token.value = newToken
    user.value = response.data.user ?? null

    localStorage.setItem('token', newToken)
    localStorage.setItem('user', JSON.stringify(user.value))
  }

  async function logout(){
    try {
      await api.post('/logout')
    } catch (e) {
      // abaikan: tetap bersihkan data lokal
    }
    token.value = null
    user.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }
  return {token, user, isLoggedIn, login, logout}
})