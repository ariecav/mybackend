const winston = require('winston');

// Define your custom format
const logFormat = winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.printf(
        info => `${info.timestamp} ${info.level.toUpperCase()}: ${info.message}`
    )
);

const logger = winston.createLogger({
    level: 'info', // default level
    format: logFormat,
    transports: [
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                logFormat
            )
        }),
        // Add file transport for errors
        new winston.transports.File({
            filename: 'logs/error.log',
            level: 'error',
            format: winston.format.json() // store errors in JSON format for easier parsing
        }),
        // Add file transport for all logs (optional)
        new winston.transports.File({
            filename: 'logs/combined.log',
            format: winston.format.json() // store all logs in JSON format
        })
    ],
    exceptionHandlers: [
        new winston.transports.File({ filename: 'logs/exceptions.log' })
    ],
    rejectionHandlers: [
        new winston.transports.File({ filename: 'logs/rejections.log' })
    ]
});

module.exports = logger;
