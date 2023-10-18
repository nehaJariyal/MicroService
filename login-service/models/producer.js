const kafka = require('kafka-node')

const client = new kafka.KafkaClient({kafkaHost: process.env.KAFKA_BOOTSTRAP_SERVERS})
    const producer = new kafka.Producer(client)
    
    producer.on('ready', () => {
        app.post('/', async (req, res) => {
            producer.send([{topic: process.env.KAFKA_TOPIC, messages: JSON.stringify(req.body)}], async (err, data) => {
                if(err) res.send(err)
                else {
                    res.send(req.body)
                } 
            })
        })
    })
