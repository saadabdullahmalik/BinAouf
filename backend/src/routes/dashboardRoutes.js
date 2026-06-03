const router = require('express').Router();
const ctrl   = require('../controllers/dashboardController');
const { verifyToken, authorize } = require('../middleware/auth');

router.get('/stats', verifyToken, authorize('admin', 'manager'), ctrl.getStats);

module.exports = router;
