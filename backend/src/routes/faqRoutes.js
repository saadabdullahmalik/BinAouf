const router = require('express').Router();
const ctrl   = require('../controllers/faqController');
const { verifyToken, authorize } = require('../middleware/auth');

/* Public */
router.get('/', ctrl.getFAQs);
router.get('/:id', ctrl.getFAQ);

/* Admin/manager */
router.use(verifyToken, authorize('admin', 'manager'));
router.post('/',          ctrl.createFAQ);
router.put('/reorder',    ctrl.reorderFAQs);
router.put('/:id',        ctrl.updateFAQ);
router.delete('/:id',     ctrl.deleteFAQ);

module.exports = router;
