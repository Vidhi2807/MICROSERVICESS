
const Restaurant = require("../models/Restaurant");

const createRestaurant = async (req, res) => {
  try {
    const { name, address } = req.body;

    if (!name || !address) {
      return res.status(400).json({
        message: "Name and address are required"
      });
    }

    const restaurant = await Restaurant.create({
      name,
      address
    });

    res.status(201).json({
      message: "Restaurant created",
      restaurant
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error"
    });
  }
};

const getRestaurants = async (req, res) => {
  try {
    const restaurant = await Restaurant.find()
      .sort({ createdAt: -1 });

    res.json({
      restaurant
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error"
    });
  }
};

const getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(
      req.params.id
    );

    if (!restaurant) {
      return res.status(404).json({
        message: "restaurant not found"
      });
    }

    res.json({
      restaurant
    });

  } catch (error) {
    console.log(error);
    return res.status(400).json({
      message: "invalid restaurant ID"
    });
  }
};

module.exports = {
  createRestaurant,
  getRestaurants,
  getRestaurantById
};
