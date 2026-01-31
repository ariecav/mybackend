const { BaseError } = require('./ApiError');

/**
 * Middleware for handling requests to non-existent routes.
 */
const notFound = (req, res, next) => {
    res.status(404).json({
        success: false,
        message: 'API endpoint does not exist'
    });
};

/**
 * Global error handling middleware.
 */
const logger = require('./logger'); // Import the logger

// ...

const globalErrorHandler = (err, req, res, next) => {
    logger.error('ERROR: %s', err.message, err); // Use logger.error


    if (err instanceof BaseError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message
        });
    }

    // For any other unexpected error, send a generic 500 response
    return res.status(500).json({
        success: false,
        message: 'An unexpected internal server error occurred.'
    });
};

module.exports = {
    notFound,
    globalErrorHandler
};
