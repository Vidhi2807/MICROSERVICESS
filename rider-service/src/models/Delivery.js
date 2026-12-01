const mongoose = require('mongoose');

const deliverySchema = new mongoose.Schema({
    orderId: {
        type: String,
        required: true
    },

    customerId: {
        type: String,
        required: true
    },

    restaurantId: {
        type: String,
        required: true
    },

    riderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Rider',
        default: null
    },

    pickupAddress: {
        type: String,
        required: true
    },

    deliveryAddress: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ['Pending', 'Assigned', 'Picked Up', 'On the Way', 'Delivered'],
        default: 'Pending'
    }

}, { timestamps: true });

const Delivery = mongoose.model('Delivery', deliverySchema);

module.exports = Delivery;