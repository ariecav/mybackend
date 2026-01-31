const express = require('express');
const app = express();
const port = 5001;
const logger = require('./common/function/logger'); // Import the logger

// Middleware for parsing JSON bodies
app.use(express.json());

const mainRouter = require('./routes'); // This will automatically look for routes/index.js
const { notFound, globalErrorHandler } = require('./common/function/errorHandler'); // Import error handlers

// Existing routes
app.use('/api', mainRouter);

app.get('/', (req, res) => {
  res.send('Hello from Express on port 5001!');
});

// Error handling middleware (must be last)
app.use(notFound);
app.use(globalErrorHandler);

app.listen(port, () => {
  logger.info(`Express server running on http://localhost:${port}`);
});