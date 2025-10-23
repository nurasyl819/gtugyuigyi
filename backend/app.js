import express from 'express'
import dotenv from 'dotenv'
import { initDB } from './db.js'
import authRoutes from './routes/auth.js'
import itineraryRoutes from './routes/itinerary.js'

dotenv.config()
const app = express()
app.use(express.json())

await initDB()

app.use('/api/auth', authRoutes)
app.use('/api/itineraries', itineraryRoutes)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
