const express = require('express');
const router = express.Router();

// Import individual route files
const makananRoutes = require('./makanan.routes');
const brandRoutes = require('./brand.routes'); // Import brand routes

// Use individual routes
router.use('/makanan', makananRoutes);
router.use('/brands', brandRoutes); // Use brand routes
// Future routes can be added here
// router.use('/minuman', minumanRoutes);

module.exports = router;
