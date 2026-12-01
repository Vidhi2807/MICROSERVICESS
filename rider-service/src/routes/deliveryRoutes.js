const express = require('express');

const router = express.Router();

const {
    createDelivery,
    getDeliveries,
    assignRider,
    updateDeliveryStatus
} = require('../controllers/deliveryController');

router.post('/', createDelivery);

router.get('/', getDeliveries);

router.put('/:id/assign', assignRider);

router.put('/:id/status', updateDeliveryStatus);

module.exports = router;