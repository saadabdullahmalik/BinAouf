const router = require('express').Router();
const ctrl   = require('../controllers/testimonialController');
const { verifyToken, authorize } = require('../middleware/auth');

/* Public */
router.get('/',    ctrl.getTestimonials);
router.get('/:id', ctrl.getTestimonial);

/* Admin/manager */
router.use(verifyToken, authorize('admin', 'manager'));
router.post('/',   ctrl.createTestimonial);
router.put('/:id', ctrl.updateTestimonial);
router.delete('/:id', ctrl.deleteTestimonial);

module.exports = router;
