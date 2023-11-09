require('dotenv').config()
const mongoose = require('mongoose');
const kafka = require('kafka-node');
const User = require('./orderEvent');

const client = new kafka.KafkaClient({ kafkaHost: 'kafka:9092' });
const consumer = new kafka.Consumer(client, [{ topic: 'order', partition: 0 }]);

consumer.on('message', async (message) => {
  try {
    const orderEvent = JSON.parse(message.value);
    const newOrderEvent = new User(orderEvent);
    const savedOrderEvent = await newOrderEvent.save();
    console.log('order event saved to MongoDB', savedOrderEvent);
  } catch (err) {
    console.error('Error saving order event to MongoDB:', err);
  }
});

consumer.on('error', (err) => {
  console.error('Error initializing Kafka consumer:', err);
});

mongoose.connect("mongodb://mongodb:27017/order", { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });
  