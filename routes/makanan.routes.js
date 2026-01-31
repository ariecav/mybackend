const express = require('express');
const router = express.Router();
const makananCollector = require('../collector/makanan.collector');

// Define a route for fetching all makanan
// This route will use the getAllMakanan function from the collector
router.get('/', makananCollector.getAllMakanan);

// Define a route for fetching makanan under 100k
router.get('/under-100k', makananCollector.getMakananUnder100k);

module.exports = router;
