const brandRepository = require('../repositories/brand.repository');

/**
 * Fetches specific fields for all brands. Delegates the database call to the brandRepository.
 * @returns {Promise<Array>} A promise that resolves with an array of brand objects.
 */
function getAllBrands() {
    return brandRepository.findAll();
}

/**
 * Fetches specific fields for brands with 'saham' greater than minStock. Delegates to brandRepository.
 * @param {number} minStock The minimum stock value to filter by.
 * @returns {Promise<Array>} A promise that resolves with an array of brand objects.
 */
function getBrandsByStockGreaterThan(minStock) {
    return brandRepository.findByStockGreaterThan(minStock);
}

/**
 * Creates a new brand in the database. Delegates the creation to the brandRepository.
 * @param {object} brandData - The data for the new brand.
 * @returns {Promise<number>} A promise that resolves with the ID of the newly created brand.
 */
function createBrand(brandData) {
    return brandRepository.create(brandData);
}

module.exports = {
    getAllBrands,
    getBrandsByStockGreaterThan,
    createBrand
};
