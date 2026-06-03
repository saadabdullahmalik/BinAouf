const { body } = require('express-validator');

const createRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2, max: 60 }),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('role').optional().isIn(['admin','manager','user']).withMessage('Invalid role'),
];

const updateRules = [
  body('name').optional().trim().isLength({ min: 2, max: 60 }),
  body('email').optional().isEmail().normalizeEmail(),
  body('role').optional().isIn(['admin','manager','user']),
  body('isActive').optional().isBoolean(),
];

module.exports = { createRules, updateRules };
