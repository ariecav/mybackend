class BaseError extends Error {
    constructor(name, statusCode, description) {
        super(description);
        this.name = name;
        this.statusCode = statusCode;
        Object.setPrototypeOf(this, new.target.prototype);
        Error.captureStackTrace(this);
    }
}

class ApiError extends BaseError {
    constructor(name = 'ApiError', statusCode = 500, description = 'Internal Server Error') {
        super(name, statusCode, description);
    }
}

class NotFoundError extends ApiError {
    constructor(description = 'Not Found') {
        super('NotFoundError', 404, description);
    }
}

module.exports = {
    BaseError, // Export BaseError here
    ApiError,
    NotFoundError,
};
