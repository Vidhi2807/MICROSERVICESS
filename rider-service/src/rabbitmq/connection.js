const amqp = require('amqplib');

let channel;

const connectRabbitMQ = async () => {
    try {
        const connection = await amqp.connect(
            process.env.RABBITMQ_URL
        );

        channel = await connection.createChannel();

        console.log('RabbitMQ connected successfully');

        return channel;

    } catch (error) {
        console.log('RabbitMQ connection failed:', error.message);

        throw error;
    }
};

module.exports = connectRabbitMQ;
