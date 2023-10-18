const kafka = require('kafka-node')
const User=require('./orderSchema')
require('dotenv').config()



    const client = new kafka.KafkaClient({kafkaHost: process.env.KAFKA_BOOTSTRAP_SERVERS})
    console.log("___________^^^^_^_^_^_^_",client)
    const consumer = new kafka.Consumer(client, [{topic: process.env.KAFKA_TOPIC}], {
        autoCommit: false
    })

    consumer.on('message', async(message) => {
        const user = new User(JSON.parse(message.value))
        await user.save()
        
    })

    consumer.on('error', (err) => {
        console.log(err)
    })

