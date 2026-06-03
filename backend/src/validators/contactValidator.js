const { body } = require('express-validator');

const PRODUCTS = [
  'Edible Himalayan Salt',
  'Animal Lick Salt Blocks',
  'Bath & Spa Salt',
  'Salt Lamps & Décor',
  'Custom / Private Label',
  'Multiple Products / Container',
];

const ORDER_TYPES = [
  'Sample Order',
  'Wholesale',
  'Bulk / Container',
  'Private Label',
  'Retail / Small',
  'Just Enquiring',
];

const submitRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('subject').trim().notEmpty().withMessage('Subject is required').isLength({ max: 300 }),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ max: 5000 }),
  body('company').optional().trim().isLength({ max: 120 }),
  body('phone').optional().trim().isLength({ max: 50 }),
  body('country').optional().trim().isLength({ max: 100 }),
  body('product').optional().isIn(PRODUCTS).withMessage('Invalid product selection'),
  body('orderType').optional().isIn(ORDER_TYPES).withMessage('Invalid order type'),
  body('quantity').optional().trim().isLength({ max: 100 }),
  body('market').optional().trim().isLength({ max: 100 }),
  body('skipEmail').optional().isBoolean().toBoolean(),
];

module.exports = { submitRules, PRODUCTS, ORDER_TYPES };
