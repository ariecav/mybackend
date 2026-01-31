const db = require('../db');

/**
 * Fetches all food items from the 'makanan' table.
 * @returns {Promise<Array>} A promise that resolves with an array of food objects.
 */
function getAllMakanan() {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM makanan', [], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }
        });
    });
}

/**
 * Fetches food items from the 'makanan' table with a price less than maxPrice.
 * @param {number} maxPrice The maximum price to filter by.
 * @returns {Promise<Array>} A promise that resolves with an array of food objects.
 */
function getMakananByPrice(maxPrice) {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM makanan WHERE harga < ?';
        db.all(sql, [maxPrice], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }
        });
    });
}

module.exports = {
    getAllMakanan,
    getMakananByPrice
};
