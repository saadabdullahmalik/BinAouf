const { body } = require('express-validator');

const CATEGORIES = ['edible','animal','bath','decor','tiles','bricks','custom'];

const createRules = [
  body('name').trim().notEmpty().withMessage('Product name is required').isLength({ max: 120 }),
  body('category').isIn(CATEGORIES).withMessage('Invalid category'),
  body('description').optional().trim().isLength({ max: 1200 }),
  body('tags').optional().isArray(),
  body('specs').optional().isArray(),
  body('specs.*.label').optional().notEmpty().withMessage('Spec label is required'),
  body('specs.*.value').optional().notEmpty().withMessage('Spec value is required'),
  body('packInfo').optional().isArray(),
  body('isActive').optional().isBoolean(),
  body('isFeatured').optional().isBoolean(),
  body('order').optional().isInt({ min: 0 }),
];

const updateRules = createRules.map((rule) => rule.optional());

module.exports = { createRules, updateRules };
