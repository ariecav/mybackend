const sqlite3 = require('sqlite3').verbose();
const dbPath = './database.db';
const logger = require('../common/function/logger'); // Import the logger

// Create a single, shared database connection
const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE, (err) => {
    if (err) {
        logger.error('Error connecting to database:', err.message);
    } else {
        logger.info('Connected to the shared SQLite database.');
    }
});

module.exports = db;
