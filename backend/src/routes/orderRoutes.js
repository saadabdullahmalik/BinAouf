const router = require('express').Router();
const ctrl   = require('../controllers/orderController');
const { verifyToken, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createRules, updateRules } = require('../validators/orderValidator');

router.use(verifyToken, authorize('admin', 'manager'));

router.route('/')
  .get(ctrl.getOrders)
  .post(createRules, validate, ctrl.createOrder);

router.route('/:id')
  .get(ctrl.getOrder)
  .put(updateRules, validate, ctrl.updateOrder)
  .delete(authorize('admin'), ctrl.deleteOrder);

router.post('/:id/notes', ctrl.addNote);

module.exports = router;
