const router = require('express').Router();
const ctrl   = require('../controllers/inquiryController');
const { verifyToken, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createRules, updateRules, addNoteRules } = require('../validators/inquiryValidator');

/* Public */
router.post('/', createRules, validate, ctrl.createInquiry);

/* Protected — admin & manager */
router.use(verifyToken, authorize('admin', 'manager'));

router.get('/stats', ctrl.getInquiryStats);
router.get('/', ctrl.getInquiries);

router.route('/:id')
  .get(ctrl.getInquiry)
  .put(updateRules, validate, ctrl.updateInquiry)
  .delete(authorize('admin'), ctrl.deleteInquiry);

router.post('/:id/notes',   addNoteRules, validate, ctrl.addNote);
router.post('/:id/convert', ctrl.convertToOrder);

module.exports = router;
