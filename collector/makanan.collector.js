const makananService = require('../service/makanan.service');
const asyncHandler = require('../common/function/asyncHandler'); // Import asyncHandler

/**
 * Handles the logic for fetching all 'makanan' and sending a response.
 */
const getAllMakanan = asyncHandler(async (req, res) => {
    const makanan = await makananService.getAllMakanan();
    const formattedMakanan = makanan.map(item => ({
        Makanan: item.nama_makanan,
        Negara: item.negara,
        Rp: item.harga
    }));
    res.json(formattedMakanan);
});

/**
 * Handles the logic for fetching 'makanan' with price less than 100000 and sending a response.
 */
const getMakananUnder100k = asyncHandler(async (req, res) => {
    const makanan = await makananService.getMakananByPrice(100000);
    const formattedMakanan = makanan.map(item => ({
        Makanan: item.nama_makanan,
        Negara: item.negara,
        Rp: item.harga
    }));
    res.json(formattedMakanan);
});

module.exports = {
    getAllMakanan,
    getMakananUnder100k
};