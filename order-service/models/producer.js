const kafka = require('kafka-node');
const OrderSchema = require('./orderSchema.js');
const client = new kafka.KafkaClient({ kafkaHost: 'kafka:9092' });
const producer = new kafka.Producer(client);


async function orderproducer(req, res) {
  try {

    const { customerName, customerEmail, shippingAddress } = req.body;

    const orderSchema = new OrderSchema({
      customerName,
      customerEmail,
      shippingAddress,
    });

    const savedOrderData = await orderSchema.save();
    const payloads = [
      {
        topic: 'order',
        messages: JSON.stringify(savedOrderData),
      },
    ];

    producer.send(payloads, (err, data) => {
      if (err) {
        console.error('Error sending message', err);
        res.status(500).json({ error: 'Internal Server Error' });
      } else {
        console.log('Message sent', data);
        res.status(200).json({ message: 'order request processed and sent to Kafka' });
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
  orderproducer,

};