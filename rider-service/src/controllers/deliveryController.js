const Delivery = require('../models/Delivery');
const Rider = require('../models/Rider');

// Create Delivery
const createDelivery = async (req, res) => {
    try {
        const {
            orderId,
            customerId,
            restaurantId,
            pickupAddress,
            deliveryAddress
        } = req.body;

        const delivery = await Delivery.create({
            orderId,
            customerId,
            restaurantId,
            pickupAddress,
            deliveryAddress
        });

        res.status(201).json({
            message: 'Delivery created successfully',
            delivery
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Get All Deliveries
const getDeliveries = async (req, res) => {
    try {
        const deliveries = await Delivery.find();

        res.status(200).json({
            deliveries
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Assign Rider to Delivery
const assignRider = async (req, res) => {
    try {
        const { riderId } = req.body;

        const rider = await Rider.findById(riderId);

        if (!rider) {
            return res.status(404).json({
                message: 'Rider not found'
            });
        }

        if (!rider.isAvailable) {
            return res.status(400).json({
                message: 'Rider is not available'
            });
        }

        const delivery = await Delivery.findByIdAndUpdate(
            req.params.id,
            {
                riderId,
                status: 'Assigned'
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!delivery) {
            return res.status(404).json({
                message: 'Delivery not found'
            });
        }

        res.status(200).json({
            message: 'Rider assigned successfully',
            delivery
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Update Delivery Status
const updateDeliveryStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const delivery = await Delivery.findByIdAndUpdate(
            req.params.id,
            { status },
            {
                new: true,
                runValidators: true
            }
        );

        if (!delivery) {
            return res.status(404).json({
                message: 'Delivery not found'
            });
        }

        res.status(200).json({
            message: 'Delivery status updated successfully',
            delivery
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    createDelivery,
    getDeliveries,
    assignRider,
    updateDeliveryStatus
};