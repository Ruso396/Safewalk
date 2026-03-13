const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  console.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  res.status(statusCode).json({
    success: false,
    message,
    error:
      process.env.NODE_ENV === 'production'
        ? undefined
        : err.stack || err.toString()
  });
};

module.exports = {
  notFoundHandler,
  errorHandler
};

