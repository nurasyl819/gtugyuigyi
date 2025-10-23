<template>
  <div>
    <h1>Register</h1>
    <form @submit.prevent="register">
      <input v-model="username" placeholder="Username" required />
      <input type="password" v-model="password" placeholder="Password" required />
      <button>Create Account</button>
    </form>
    <p v-if="error" style="color:red">{{ error }}</p>
    <p v-if="success" style="color:green">Registered! <router-link to="/login">Login now</router-link></p>
  </div>
</template>

<script>
import { ref } from 'vue'
export default {
  setup() {
    const username = ref('')
    const password = ref('')
    const error = ref('')
    const success = ref(false)

    const register = () => {
      error.value = ''
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      if (users.find(u => u.username === username.value)) {
        error.value = 'Username already taken'
        return
      }
      users.push({ username: username.value, password: password.value })
      localStorage.setItem('users', JSON.stringify(users))
      success.value = true
      username.value = ''
      password.value = ''
    }

    return { username, password, register, error, success }
  }
}
</script>
