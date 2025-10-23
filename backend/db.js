const { Low } = require('lowdb')
const { JSONFile } = require('lowdb/node')  // v5 путь
const path = require('path')

const file = path.join(__dirname, 'data.json')
const adapter = new JSONFile(file)
const db = new Low(adapter)

// Инициализация данных
async function initDB() {
  await db.read()
  db.data = db.data || { users: [], itineraries: [] }
  await db.write()
}

module.exports = { db, initDB }
