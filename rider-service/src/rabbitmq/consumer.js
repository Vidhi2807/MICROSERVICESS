const Delivery = require('../models/Delivery');

const startConsumer = async (channel) => {
    try {
        const queue = 'rider_order_queue';

        await channel.assertQueue(queue, {
            durable: true
        });

        console.log('Rider Consumer is waiting for orders...');

        channel.consume(queue, async (message) => {

            if (message !== null) {
                try {
                    const orderData = JSON.parse(
                        message.content.toString()
                    );

                    const delivery = await Delivery.create({
                        orderId: orderData.orderId,
                        customerId: orderData.customerId,
                        restaurantId: orderData.restaurantId,
                        pickupAddress: orderData.pickupAddress,
                        deliveryAddress: orderData.deliveryAddress
                    });

                    console.log(
                        'New delivery created:',
                        delivery._id
                    );

                    channel.ack(message);

                } catch (error) {
                    console.log(
                        'Error receiving order:',
                        error.message
                    );

                    channel.nack(message, false, false);
                }
            }

        });

    } catch (error) {
        console.log('Consumer error:', error.message);
    }
};

module.exports = startConsumer;