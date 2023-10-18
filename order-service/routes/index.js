var express = require('express');
var router = express.Router();
const orderController=require("../controllers/order")
const authMiddlware=require('../middleware/auth')
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../../common/swagger.json');

router.use('/api-docs', swaggerUi.serve);
router.get('/api-docs', swaggerUi.setup(swaggerDocument));

router.post('/order',authMiddlware,orderController.createOrder)
router.get('/orders',authMiddlware,orderController.getOrders)

 
module.exports = router;
