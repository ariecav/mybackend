const brandService = require('../service/brand.service');
const asyncHandler = require('../common/function/asyncHandler');

/**
 * Handles the logic for fetching all 'brands' and sending a response.
 */
const getAllBrands = asyncHandler(async (req, res) => {
    const brands = await brandService.getAllBrands();
    res.json(brands);
});

/**
 * Handles the logic for fetching 'brands' with stock greater than 10,000,000 and sending a response.
 */
const getBrandsAbove10MillionStock = asyncHandler(async (req, res) => {
    const brands = await brandService.getBrandsByStockGreaterThan(10000000);
    res.json(brands);
});

/**
 * Handles the logic for creating a new 'brand'.
 */
const createBrand = asyncHandler(async (req, res) => {
    const brandData = req.body; // Data is already validated by middleware
    const newBrandId = await brandService.createBrand(brandData);
    res.status(201).json({ message: 'Brand created successfully', id: newBrandId, ...brandData });
});

module.exports = {
    getAllBrands,
    getBrandsAbove10MillionStock,
    createBrand
};
