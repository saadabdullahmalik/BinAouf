const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const ctrl = require('../controllers/contactController');
const validate = require('../middleware/validate');
const { submitRules } = require('../validators/contactValidator');

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: 'Too many form submissions. Please wait a few minutes and try again.',
  },
});

router.post('/', contactLimiter, submitRules, validate, ctrl.submitContact);

module.exports = router;
