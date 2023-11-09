const mongoose = require('mongoose');

const loginEventSchema = new mongoose.Schema({
  name: {
    type: String
  },
  email: {
    type: String,
   //  required: true,
  },
  password: {
   type: String,
   // required: true,
 },
 contactNumber: {
   type: String,
   // required: true,
 },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

// Create the LoginEvent model
const LoginEvent = mongoose.model('Login_Event', loginEventSchema);

module.exports = LoginEvent;