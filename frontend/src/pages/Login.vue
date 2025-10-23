<template>
  <div class="login-page">
    <h1>Login</h1>
    <form @submit.prevent="login">
      <label>Username:</label>
      <input v-model="username" type="text" placeholder="Введите username" required />

      <label>Password:</label>
      <input v-model="password" type="password" placeholder="Введите пароль" required />

      <button type="submit">Login</button>
    </form>

    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="success" class="success">Login успешен!</p>
  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'Login',
  setup() {
    const username = ref('')
    const password = ref('')
    const error = ref('')
    const success = ref(false)

    const login = () => {
      error.value = ''
      success.value = false

      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const user = users.find(u => u.username === username.value && u.password === password.value)

      if (!user) {
        error.value = 'Неверный username или пароль'
        return
      }

      // Сохраняем "токен" в localStorage (можно просто username)
      localStorage.setItem('token', username.value)
      success.value = true
      username.value = ''
      password.value = ''
    }

    return { username, password, login, error, success }
  }
}
</script>

<style scoped>
.login-page { max-width: 400px; margin: 20px auto; display: flex; flex-direction: column; gap: 10px; }
input { padding: 5px; font-size: 16px; width: 100%; }
button { padding: 10px; font-size: 16px; background-color: #42b983; color: white; border: none; cursor: pointer; }
button:hover { background-color: #35495e; }
.error { color: red; font-weight: bold; }
.success { color: green; font-weight: bold; }
</style>
