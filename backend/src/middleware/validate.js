const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');

/**
 * Must be placed AFTER the express-validator chain in a route.
 * Collects all errors and throws a single 422 ApiError.
 */
const validate = (req, _res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const errors = result.array().map((e) => ({
    field:   e.path || e.param,
    message: e.msg,
  }));

  throw new ApiError(422, 'Validation failed', errors);
};

module.exports = validate;
