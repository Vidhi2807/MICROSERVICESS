const Rider = require('../models/Rider');

// Get All Riders
const getRiders = async (req, res) => {
    try {
        const riders = await Rider.find().select('-password');

        res.status(200).json({
            riders
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Get Single Rider
const getRider = async (req, res) => {
    try {
        const rider = await Rider.findById(req.params.id)
            .select('-password');

        if (!rider) {
            return res.status(404).json({
                message: 'Rider not found'
            });
        }

        res.status(200).json({
            rider
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Update Rider
const updateRider = async (req, res) => {
    try {
        const { name, phone, vehicleType, isAvailable } = req.body;

        const rider = await Rider.findByIdAndUpdate(
            req.params.id,
            {
                name,
                phone,
                vehicleType,
                isAvailable
            },
            {
                new: true,
                runValidators: true
            }
        ).select('-password');

        if (!rider) {
            return res.status(404).json({
                message: 'Rider not found'
            });
        }

        res.status(200).json({
            message: 'Rider updated successfully',
            rider
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    getRiders,
    getRider,
    updateRider
};