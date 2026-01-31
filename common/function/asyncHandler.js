/**
 * A higher-order function to wrap async route handlers and catch errors.
 * @param {Function} requestHandler - The async route handler function.
 * @returns {Function} An Express route handler with error catching.
 */
const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next)).catch(err => next(err));
    };
};

module.exports = asyncHandler;
