const router = require('express').Router();
const ctrl   = require('../controllers/productController');
const { verifyToken, authorize } = require('../middleware/auth');
const upload   = require('../middleware/upload');
const validate = require('../middleware/validate');
const { createRules, updateRules } = require('../validators/productValidator');

/* Public */
router.get('/',                    ctrl.getProducts);
router.get('/category/:category',  ctrl.getByCategory);
router.get('/:id',                 ctrl.getProduct);

/* Admin/manager only */
router.post(
  '/',
  verifyToken, authorize('admin', 'manager'),
  upload.array('images', 8),
  createRules, validate,
  ctrl.createProduct
);
router.put(
  '/:id',
  verifyToken, authorize('admin', 'manager'),
  upload.array('images', 8),
  updateRules, validate,
  ctrl.updateProduct
);
router.delete(
  '/:id',
  verifyToken, authorize('admin'),
  ctrl.deleteProduct
);

module.exports = router;
