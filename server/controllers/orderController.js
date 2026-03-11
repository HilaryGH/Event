import { Order } from '../models/Order.js'
import { Event } from '../models/Event.js'

// @desc    Create a new order (ticket purchase)
// @route   POST /api/orders
export const createOrder = async (req, res, next) => {
  try {
    const { name, email, tickets, eventId } = req.body

    if (!name || !email || !tickets || !eventId) {
      res.status(400)
      throw new Error('Please provide name, email, tickets, and eventId')
    }

    const event = await Event.findById(eventId)
    if (!event) {
      res.status(404)
      throw new Error('Event not found')
    }

    const ticketCount = Number(tickets)
    if (Number.isNaN(ticketCount) || ticketCount <= 0) {
      res.status(400)
      throw new Error('Tickets must be a positive number')
    }

    const totalPrice = ticketCount * event.price

    const order = await Order.create({
      name,
      email,
      tickets: ticketCount,
      totalPrice,
      eventId: event._id,
    })

    res.status(201).json(order)
  } catch (error) {
    next(error)
  }
}

// @desc    Get all orders
// @route   GET /api/orders
export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('eventId', 'title date location price')
      .sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    next(error)
  }
}

