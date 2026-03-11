import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import { Event } from './models/Event.js'
import events from './sampleData/events.json' assert { type: 'json' }

dotenv.config()

// Simple seeding script to populate the database with sample events
const seedEvents = async () => {
  try {
    await connectDB()

    await Event.deleteMany()
    await Event.insertMany(events)

    console.log('Sample events seeded successfully')
    process.exit(0)
  } catch (error) {
    console.error('Seeding error:', error.message)
    process.exit(1)
  }
}

seedEvents()

