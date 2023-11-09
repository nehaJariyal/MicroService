var express = require('express');
var router = express.Router();
const orderController=require("../controllers/order")
const authMiddlware=require('../middleware/auth')
const orderProducer=require('../models/producer')


router.post('/order',authMiddlware,orderController.createOrder)
router.get('/orders',authMiddlware,orderController.getOrders)
router.post('/orderproducer',authMiddlware,orderProducer.orderproducer)

 
module.exports = router;
