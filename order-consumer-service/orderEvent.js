const mongoose = require('mongoose');

// Define the schema for the orderEvent model
const orderEventSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true,
  },
  customerEmail: {
    type: String,
    required: true,
  },
  shippingAddress: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

// Create the LoginEvent model
const OrderEvent = mongoose.model('order_Event', orderEventSchema);

module.exports = OrderEvent;