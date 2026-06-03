const ApiError = require('../utils/ApiError');

const handleSequelizeValidation = (err) => {
  const messages = err.errors.map((e) => e.message);
  return new ApiError(422, `Validation failed: ${messages.join('. ')}`);
};

const handleUniqueConstraint = (err) => {
  const field = err.errors?.[0]?.path || 'field';
  return new ApiError(409, `Duplicate value for field '${field}'. Please use a different value.`);
};

const handleForeignKey = () =>
  new ApiError(400, 'Invalid reference — related record does not exist');

const handleJWTError = () =>
  new ApiError(401, 'Invalid token — please log in again');

const handleJWTExpiredError = () =>
  new ApiError(401, 'Token expired — please log in again');

const errorHandler = (err, req, res, _next) => {
  let error = err;

  if (err.name === 'SequelizeValidationError') error = handleSequelizeValidation(err);
  if (err.name === 'SequelizeUniqueConstraintError') error = handleUniqueConstraint(err);
  if (err.name === 'SequelizeForeignKeyConstraintError') error = handleForeignKey(err);
  if (err.name === 'JsonWebTokenError') error = handleJWTError();
  if (err.name === 'TokenExpiredError') error = handleJWTExpiredError();
  if (!error.statusCode && (err.code === 'EAUTH' || err.code === 'ESOCKET')) {
    error = new ApiError(503, 'Email could not be sent. Please try again later or contact us directly by email.');
  }

  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal Server Error';

  if (process.env.NODE_ENV === 'development' || process.env.DEBUG === 'true') {
    console.error(`[ERROR] ${req.method} ${req.originalUrl} → ${statusCode}: ${message}`);
    if (statusCode === 500) console.error(err.stack);
  }

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    ...(error.errors?.length && { errors: error.errors }),
    ...((process.env.NODE_ENV === 'development' || process.env.DEBUG === 'true') &&
      statusCode === 500 && { stack: err.stack }),
  });
};

module.exports = errorHandler;
