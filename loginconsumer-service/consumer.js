require('dotenv').config()
const mongoose = require('mongoose');
const Userschema=require('./loginEvent')

const kafka = require('kafka-node');
const client = new kafka.KafkaClient({ kafkaHost: 'kafka:9092' });
const consumer = new kafka.Consumer(client, [{ topic: 'login', partition: 0 }]);

consumer.on('message', async (message) => {
  try {
    const loginEvent = JSON.parse(message.value);
    const newLoginEvent = new Userschema(loginEvent);
    const savedLoginEvent = await newLoginEvent.save();
    console.log('login event saved to MongoDB', savedLoginEvent);
  } catch (err) {
    console.error('Error saving login event to MongoDB:', err);
  }
});

consumer.on('error', (err) => {
  console.error('Error initializing Kafka consumer:', err);
});

mongoose.connect("mongodb://mongodb:27017/login_event", { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });
  