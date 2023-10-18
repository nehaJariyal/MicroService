var express = require('express');
var router = express.Router();
const userController=require("../controllers/user.js")
//  const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../../common/swagger.json');

router.use('/api-docs', swaggerUi.serve);
router.get('/api-docs', swaggerUi.setup(swaggerDocument));


router.post('/signup',userController.signUp)
router.post('/login',userController.logIn)
router.post('/forgotPassword',userController.forgotPassword)
router.post('/resetPassword',userController.resetPassword)
router.get('/helthcheck',userController.healthChecker)

 
module.exports = router;
