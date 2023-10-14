const Order=require('../models/orderSchema')

 async function createOrder(req, res) {
    try {
      const newOrder = new Order(req.body);
      const savedOrder = await newOrder.save();
      res.status(201).json(savedOrder);
    } catch (error) {
      res.status(500).json({ error: 'Could not create the order' });
    }
  }
  

   async function getOrders(req, res) {
    try {
      const orders = await Order.find();
      res.status(200).json(orders);
    } catch (error) {
      res.status(500).json({ error: 'Could not retrieve orders' });
    }
  }
  

  module.exports = {
    createOrder,
    getOrders
  };