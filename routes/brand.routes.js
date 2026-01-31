const express = require('express');
const router = express.Router();
const brandCollector = require('../collector/brand.collector');
const validate = require('../common/validation/validate.middleware'); // Import validation middleware
const { brandSchema } = require('../common/validation/brand.schema'); // Import brand schema

// Define a route for fetching all brands
router.get('/', brandCollector.getAllBrands);

// Define a route for fetching brands with stock above 10 million
router.get('/above-10m-stock', brandCollector.getBrandsAbove10MillionStock);

// Define a route for creating a new brand (with validation)
router.post('/', validate(brandSchema, 'body'), brandCollector.createBrand);

module.exports = router;
