const { body } = require('express-validator');

const STATUSES  = ['pending','confirmed','processing','shipped','delivered','cancelled'];
const PAY_STATUSES = ['unpaid','partial','paid'];
const TERMS     = ['FOB','CIF','DDP','EXW','DAP',''];

const createRules = [
  body('clientName').trim().notEmpty().withMessage('Client name is required'),
  body('clientEmail').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('items').isArray({ min: 1 }).withMessage('At least one order item is required'),
  body('items.*.productName').notEmpty().withMessage('Product name is required for each item'),
  body('inquiryRef').optional().isMongoId(),
  body('shippingTerms').optional().isIn(TERMS),
  body('status').optional().isIn(STATUSES),
  body('paymentStatus').optional().isIn(PAY_STATUSES),
];

const updateRules = [
  body('status').optional().isIn(STATUSES),
  body('paymentStatus').optional().isIn(PAY_STATUSES),
  body('shippingTerms').optional().isIn(TERMS),
  body('trackingInfo').optional().trim(),
  body('estimatedDelivery').optional().isISO8601(),
  body('assignedTo').optional().isMongoId(),
];

module.exports = { createRules, updateRules };
