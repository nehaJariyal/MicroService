const kafka = require('kafka-node');
const client = new kafka.KafkaClient({ kafkaHost: 'kafka:9092' });
const producer = new kafka.Producer(client);
const LoginSchema=require('./userSchema')


async function loginproducer(req, res) {
  try {
    console.log('Received a login request');

    const { name, email, password,contactNumber } = req.body;

    const loginSchema = new LoginSchema({
      name,
      email,
      password,
      contactNumber
      
    });
    

    const savedLoginData = await loginSchema.save();
    const payloads = [
      {
        topic: 'login',  
        messages: JSON.stringify(savedLoginData),
      },
    ];
    producer.send(payloads, (err, data) => {
      if (err) {
        console.error('Error sending message', err);
        res.status(500).json({ error: 'Internal Server Error' });
      } else {
        console.log('Message sent', data);
        res.status(200).json({ message: 'login request processed and sent to Kafka' });
      }
    });

    producer.on('ready', () => {
      console.log('Kafka producer is ready');
    });

    producer.on('error', (err) => {
      console.error('Error initializing Kafka producer:', err);
    });

  } catch (error) {
    throw error
  }
}

module.exports = {
  loginproducer,
}; 