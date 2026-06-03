const router = require('express').Router();
const ctrl   = require('../controllers/authController');
const { verifyToken } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { loginRules, registerRules, changePasswordRules } = require('../validators/authValidator');

router.post('/login',           loginRules,          validate, ctrl.login);
router.post('/register',        verifyToken,         registerRules, validate, ctrl.register);
router.get('/me',               verifyToken,         ctrl.getMe);
router.put('/change-password',  verifyToken,         changePasswordRules, validate, ctrl.changePassword);
router.post('/logout',          verifyToken,         ctrl.logout);

module.exports = router;
