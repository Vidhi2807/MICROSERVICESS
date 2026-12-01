const express = require('express');

const router = express.Router();

const {
    getRiders,
    getRider,
    updateRider
} = require('../controllers/riderController');

router.get('/', getRiders);

router.get('/:id', getRider);

router.put('/:id', updateRider);

module.exports = router;