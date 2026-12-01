const Rider = require('../models/Rider');
const bcrypt = require('bcryptjs');

// Register Rider
const registerRider = async (req, res) => {
    try {
        const { name, email, password, phone, vehicleType } = req.body;

        const existingRider = await Rider.findOne({ email });

        if (existingRider) {
            return res.status(400).json({
                message: 'Rider already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const rider = await Rider.create({
            name,
            email,
            password: hashedPassword,
            phone,
            vehicleType
        });

        res.status(201).json({
            message: 'Rider registered successfully',
            rider: {
                id: rider._id,
                name: rider.name,
                email: rider.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Login Rider
const loginRider = async (req, res) => {
    try {
        const { email, password } = req.body;

        const rider = await Rider.findOne({ email });

        if (!rider) {
            return res.status(404).json({
                message: 'Rider not found'
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            rider.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: 'Invalid password'
            });
        }

        res.status(200).json({
            message: 'Login successful',
            rider: {
                id: rider._id,
                name: rider.name,
                email: rider.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    registerRider,
    loginRider
};