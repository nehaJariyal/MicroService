const kafka = require('kafka-node');

// Configure Kafka client
const client = new kafka.KafkaClient({ kafkaHost: 'localhost:9092' }); // Replace with your Kafka broker address

// Define the topic name and other configuration
const topicName = 'login';
const partitions = 1;
const replicationFactor = 1;

// Create the topic
const topicsToCreate = [
    {
        topic: topicName,
        partitions: partitions,
        replicationFactor: replicationFactor,
    },
];

client.createTopics(topicsToCreate, (error, result) => {
    if (error) {
        console.error(`Error creating topic: ${error}`);
    } else {
        console.log(`Topic "${topicName}" created successfully!`);
        console.log(result);
    }
});
