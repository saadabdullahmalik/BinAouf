/**
 * Wraps an async route handler so that any rejection is passed to next()
 * instead of causing an unhandled-promise-rejection crash.
 */
const catchAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = catchAsync;
