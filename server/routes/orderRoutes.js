import express from 'express'
import { createOrder, getOrders } from '../controllers/orderController.js'

const router = express.Router()

// Routes for ticket orders
router.route('/').post(createOrder).get(getOrders)

export default router

