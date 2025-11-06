const express = require('express')
const router = express.Router()

const {createOrder, getOrders, getOrderById} = require('../controllers/orderController')
const {isAutheticated, isadmin} = require('../middleware/authMiddleware')

router.post('/placeOrder',isAutheticated,createOrder)
router.get('/getOrders',isAutheticated,getOrders)
router.get('/getOrderById/:id',isAutheticated,getOrderById)




module.exports = router