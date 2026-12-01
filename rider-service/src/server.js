require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');

const connectRabbitMQ = require('./rabbitmq/connection');
const startConsumer = require('./rabbitmq/consumer');

const authRoutes = require('./routes/authRoutes');
const riderRoutes = require('./routes/riderRoutes');
const deliveryRoutes = require('./routes/deliveryRoutes');

const app = express();

app.use(cors());

app.use(express.json());


// Home Route
app.get('/', (req, res) => {
    res.send('Rider Service is running');
});


// API Routes
app.use('/api/auth', authRoutes);

app.use('/api/riders', riderRoutes);

app.use('/api/deliveries', deliveryRoutes);


// Start Server
const PORT = process.env.PORT || 5003;

const startServer = async () => {
    try {
        await connectDB();

        const channel = await connectRabbitMQ();

        await startConsumer(channel);

        app.listen(PORT, () => {
            console.log(`Rider Service running on port ${PORT}`);
        });

    } catch (error) {
        console.log('Server startup failed:', error.message);

        process.exit(1);
    }
};

startServer();