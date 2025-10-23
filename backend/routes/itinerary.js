const express = require('express')
const router = express.Router()
const db = require('../db')

// Создание маршрута
router.post('/', (req, res) => {
  const { title, days, budget, places } = req.body

  const newItinerary = {
    id: Date.now(), // уникальный ID
    title,
    days,
    budget,
    places
  }

  db.get('itineraries').push(newItinerary).write()
  res.json({ message: 'Маршрут создан', itinerary: newItinerary })
})

// Получение всех маршрутов
router.get('/', (req, res) => {
  const itineraries = db.get('itineraries').value()
  res.json(itineraries)
})

// Получение маршрута по ID
router.get('/:id', (req, res) => {
  const itinerary = db.get('itineraries')
    .find({ id: parseInt(req.params.id) })
    .value()

  if (!itinerary) return res.status(404).json({ error: 'Маршрут не найден' })
  res.json(itinerary)
})

// Удаление маршрута по ID
router.delete('/:id', (req, res) => {
  const itinerary = db.get('itineraries')
    .find({ id: parseInt(req.params.id) })
    .value()

  if (!itinerary) return res.status(404).json({ error: 'Маршрут не найден' })

  db.get('itineraries').remove({ id: parseInt(req.params.id) }).write()
  res.json({ message: 'Маршрут удалён' })
})

module.exports = router
