const { ApiError } = require('../function/ApiError');

/**
 * Middleware to validate request body or query parameters against a Joi schema.
 * @param {Joi.Schema} schema - The Joi schema to validate against.
 * @param {('body'|'query'|'params')} property - The request property to validate ('body', 'query', or 'params').
 */
const validate = (schema, property) => (req, res, next) => {
    const { error } = schema.validate(req[property], { abortEarly: false }); // abortEarly: false collects all errors

    if (error) {
        // Map Joi errors to a more readable format
        const errorMessages = error.details.map(detail => detail.message);
        // Pass the error to the global error handler
        next(new ApiError('ValidationError', 400, errorMessages.join(', ')));
    } else {
        next(); // Validation passed, proceed to the next middleware/route handler
    }
};

module.exports = validate;
