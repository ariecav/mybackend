const db = require('../db');
const BrandSchema = require('../models/brand.model');

const brandRepository = {
    /**
     * Fetches specific fields for all brands from the 'brand' table.
     * @returns {Promise<Array>} A promise that resolves with an array of brand objects.
     */
    findAll: () => {
        // Select all fields except 'id' as per user's previous request
        const fields = Object.keys(BrandSchema.fields).filter(field => field !== 'id').join(', ');
        const sql = `SELECT ${fields} FROM ${BrandSchema.tableName}`;

        return new Promise((resolve, reject) => {
            db.all(sql, [], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }, // Add the missing comma here
    // Future methods like findById, create, update, delete would go here
    /**
     * Fetches specific fields for brands from the 'brand' table where 'saham' is greater than minStock.
     * @param {number} minStock The minimum stock value to filter by.
     * @returns {Promise<Array>} A promise that resolves with an array of brand objects.
     */
    findByStockGreaterThan: (minStock) => {
        const fields = Object.keys(BrandSchema.fields).filter(field => field !== 'id').join(', ');
        const sql = `SELECT ${fields} FROM ${BrandSchema.tableName} WHERE saham > ?`;

        return new Promise((resolve, reject) => {
            db.all(sql, [minStock], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    },
    /**
     * Inserts a new brand into the 'brand' table.
     * @param {object} brandData - The data for the new brand (nama_brand, negara, saham, owner).
     * @returns {Promise<number>} A promise that resolves with the ID of the newly created brand.
     */
    create: (brandData) => {
        const { nama_brand, negara, saham, owner } = brandData;
        const sql = `INSERT INTO ${BrandSchema.tableName} (nama_brand, negara, saham, owner) VALUES (?, ?, ?, ?)`;

        return new Promise((resolve, reject) => {
            db.run(sql, [nama_brand, negara, saham, owner], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve(this.lastID); // 'this.lastID' gives the ID of the last inserted row
                }
            });
        });
    }
};

module.exports = brandRepository;
