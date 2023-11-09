var express = require('express');
var router = express.Router();
const userController=require("../controllers/user.js")
const producer=require('../models/producer.js')



router.post('/signup',userController.signUp)
router.post('/login',userController.logIn)
router.post('/forgotPassword',userController.forgotPassword)
router.post('/resetPassword',userController.resetPassword)
router.get('/helthcheck',userController.healthChecker)
router.post('/klogin',producer.loginproducer)

 
module.exports = router; 
