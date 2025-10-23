const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../db');

// Создание маршрута
router.post('/', (req, res) => {
  const { username, title, days, budget, places } = req.body;
  const data = readData();

  const userExists = data.users.find(u => u.username === username);
  if (!userExists) return res.status(400).json({ error: 'Пользователь не найден' });

  const itinerary = {
    id: Date.now(),
    user: username,
    title,
    days,
    budget,
    places
  };

  data.itineraries.push(itinerary);
  writeData(data);
  res.json({ message: 'Маршрут создан', itinerary });
});

// Получение всех маршрутов пользователя
router.get('/:username', (req, res) => {
  const data = readData();
  const userItineraries = data.itineraries.filter(i => i.user === req.params.username);
  res.json(userItineraries);
});

module.exports = router;
