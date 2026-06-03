const router = require('express').Router();
const ctrl   = require('../controllers/userController');
const { verifyToken, authorize } = require('../middleware/auth');
const upload   = require('../middleware/upload');
const validate = require('../middleware/validate');
const { createRules, updateRules } = require('../validators/userValidator');

router.use(verifyToken, authorize('admin'));

router.route('/')
  .get(ctrl.getUsers)
  .post(createRules, validate, ctrl.createUser);

router.route('/:id')
  .get(ctrl.getUser)
  .put(upload.single('avatar'), updateRules, validate, ctrl.updateUser)
  .delete(ctrl.deleteUser);

module.exports = router;
