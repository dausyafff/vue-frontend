import {ref, computed} from 'vue'
import {defineStore} from 'pinia'
import api from '../api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token'))
  const user = ref(JSON.parse(localStorage.getItem('user') || '{}'))

  const isLoggedIn = computed( () => !!token.value)

  async function login(email, password){
    const response = await api.post('/login', {email, password})
    token.value = response.data.token
    user.value = response.data.user

    localStorage.setItem('token', token.value)
    localStorage.setItem('user', JSON.stringify(user.value))
  }

  async function logout(){
    try {
      await api.post('/logout')
    } catch (e) {
      // abaikan: tetap bersihkan data lokal
    }
    token.value = null
    user.value = {}
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }
  return {token, user, isLoggedIn, login, logout}
})