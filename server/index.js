import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { connectDB } from './config/db.js'
import eventRoutes from './routes/eventRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import { notFound, errorHandler } from './middleware/errorMiddleware.js'

dotenv.config()

const app = express()

// Connect to MongoDB
connectDB()

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Allow CORS from Vite dev server and Netlify frontend
const allowedOrigins = [
  'http://localhost:5173',           // dev
  'https://eventtrac.netlify.app'    // production frontend
]

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like Postman or server-to-server)
      if (!origin) return callback(null, true)
      if (allowedOrigins.indexOf(origin) === -1) {
        const msg = `The CORS policy for this site does not allow access from the specified Origin.`
        return callback(new Error(msg), false)
      }
      return callback(null, true)
    },
    credentials: true, // if you use cookies or auth
  })
)

// Basic health check
app.get('/', (req, res) => {
  res.send('Event ticketing API is running')
})

// API routes
app.use('/api/events', eventRoutes)
app.use('/api/orders', orderRoutes)

// Error handling middleware
app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

