// Global error handler middleware
const errorHandler = (err, req, res, next) => {
  const status = err.name === 'CastError' || err.name === 'ValidationError' ? 400 : 500;
  res.status(status).json({ message: err.message || 'Server error' });
};

module.exports = errorHandler;
