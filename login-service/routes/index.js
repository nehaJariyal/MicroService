var express = require('express');
var router = express.Router();
const userController=require("../controllers/user.js")


router.post('/signup',userController.signUp)
router.post('/login',userController.logIn)
router.post('/forgotPassword',userController.forgotPassword)
router.post('/resetPassword',userController.resetPassword)
router.get('/helthcheck',userController.healthChecker)

 
module.exports = router;
