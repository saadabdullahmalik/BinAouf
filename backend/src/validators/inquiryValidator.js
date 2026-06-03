const { body } = require('express-validator');

const PRODUCTS  = ['Edible Himalayan Salt','Animal Lick Salt Blocks','Bath & Spa Salt','Salt Lamps & Décor','Custom / Private Label','Multiple Products / Container'];
const ORDER_TYPES = ['Sample Order','Wholesale','Bulk / Container','Private Label','Retail / Small','Just Enquiring'];
const STATUSES    = ['new','reviewing','replied','in_progress','converted','closed'];
const PRIORITIES  = ['low','medium','high'];

const createRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('country').trim().notEmpty().withMessage('Country is required'),
  body('product').isIn(PRODUCTS).withMessage('Please select a valid product'),
  body('orderType').isIn(ORDER_TYPES).withMessage('Please select a valid order type'),
  body('message').trim().notEmpty().withMessage('Message is required')
    .isLength({ max: 2000 }).withMessage('Message cannot exceed 2000 characters'),
  body('company').optional().trim().isLength({ max: 120 }),
  body('phone').optional().trim(),
  body('quantity').optional().trim(),
  body('market').optional().trim(),
];

const updateRules = [
  body('status').optional().isIn(STATUSES).withMessage('Invalid status'),
  body('priority').optional().isIn(PRIORITIES).withMessage('Invalid priority'),
  body('assignedTo').optional().isMongoId().withMessage('Invalid user ID'),
  body('isRead').optional().isBoolean(),
];

const addNoteRules = [
  body('text').trim().notEmpty().withMessage('Note text is required'),
];

module.exports = { createRules, updateRules, addNoteRules };
