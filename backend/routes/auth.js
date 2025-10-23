const express = require('express')
const router = express.Router()
const db = require('../db')

// регистрация
router.post('/register', (req, res) => {
  const { username, password } = req.body

  if (db.get('users').find({ username }).value()) {
    return res.status(400).json({ error: 'Username уже занят' })
  }

  const newUser = { id: Date.now(), username, password }
  db.get('users').push(newUser).write()

  res.json({ message: 'Пользователь создан' })
})

// логин
router.post('/login', (req, res) => {
  const { username, password } = req.body
  const user = db.get('users').find({ username, password }).value()

  if (!user) return res.status(400).json({ error: 'Неверный логин или пароль' })

  // токен временно просто id
  res.json({ token: user.id })
})

module.exports = router
