var express = require('express');
var router = express.Router();
const orderController=require("../controllers/order")
const authMiddlware=require('../middleware/auth')

router.post('/order',authMiddlware,orderController.createOrder)
router.get('/orders',authMiddlware,orderController.getOrders)

 
module.exports = router;
