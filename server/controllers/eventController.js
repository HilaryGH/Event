import { Event } from '../models/Event.js'

// @desc    Get all events
// @route   GET /api/events
export const getEvents = async (req, res, next) => {
  try {
    const { search, location } = req.query
    const query = {}

    if (search) {
      query.title = { $regex: search, $options: 'i' }
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' }
    }

    const events = await Event.find(query).sort({ date: 1 })
    res.json(events)
  } catch (error) {
    next(error)
  }
}

// @desc    Get single event
// @route   GET /api/events/:id
export const getEventById = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)
    if (!event) {
      res.status(404)
      throw new Error('Event not found')
    }
    res.json(event)
  } catch (error) {
    next(error)
  }
}

// @desc    Create new event
// @route   POST /api/events
export const createEvent = async (req, res, next) => {
  try {
    const { title, description, date, location, price, image } = req.body

    if (!title || !description || !date || !location || !price || !image) {
      res.status(400)
      throw new Error('Please provide all required fields')
    }

    const event = await Event.create({
      title,
      description,
      date,
      location,
      price,
      image,
    })

    res.status(201).json(event)
  } catch (error) {
    next(error)
  }
}

// @desc    Update event
// @route   PUT /api/events/:id
export const updateEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)
    if (!event) {
      res.status(404)
      throw new Error('Event not found')
    }

    const { title, description, date, location, price, image } = req.body

    event.title = title ?? event.title
    event.description = description ?? event.description
    event.date = date ?? event.date
    event.location = location ?? event.location
    event.price = price ?? event.price
    event.image = image ?? event.image

    const updatedEvent = await event.save()
    res.json(updatedEvent)
  } catch (error) {
    next(error)
  }
}

// @desc    Delete event
// @route   DELETE /api/events/:id
export const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)
    if (!event) {
      res.status(404)
      throw new Error('Event not found')
    }

    await event.deleteOne()
    res.json({ message: 'Event removed' })
  } catch (error) {
    next(error)
  }
}

