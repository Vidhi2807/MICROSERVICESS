const mongoose = require('mongoose');

const riderSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    vehicleType: {
        type: String,
        default: 'Bike'
    },

    isAvailable: {
        type: Boolean,
        default: true
    }

}, { timestamps: true });

const Rider = mongoose.model('Rider', riderSchema);

module.exports = Rider;