
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const {
  connectDB
} = require("./config/db");

const {
  connectRabbitMQ
} = require("./rabbitmq/connection");

const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// HEALTH CHECK
app.get("/health", (req, res) => {
  res.status(200).json({
    service: "user-order-service",
    status: "OK"
  });
});

// AUTH ROUTES
app.use("/api/auth", authRoutes);

// ORDER ROUTES
app.use("/api/orders", orderRoutes);

// PORT
const PORT = process.env.PORT || 5001;

// START SERVER
const startServer = async () => {

  try {

    // CONNECT POSTGRESQL
    await connectDB();

    // CONNECT RABBITMQ
    await connectRabbitMQ();

    // START EXPRESS SERVER
    app.listen(PORT, () => {
      console.log(
        `User Order Service running on port ${PORT}`
      );
    });

  } catch (error) {

    console.error(
      "User Order Service startup failed:",
      error.message
    );

    process.exit(1);

  }

};

startServer();
