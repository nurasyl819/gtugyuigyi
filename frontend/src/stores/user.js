import { defineStore } from 'pinia'
import axios from 'axios'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    username: '',
  }),
  actions: {
    async login(username, password) {
      const res = await axios.post('http://localhost:3000/api/auth/login', { username, password })
      this.token = res.data.token
      this.username = username
      localStorage.setItem('token', this.token)
    },
    logout() {
      this.token = ''
      this.username = ''
      localStorage.removeItem('token')
    }
  }
})
