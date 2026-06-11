const express = require('express');
const router = express.Router();
const { authenticate, optionalAuth } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const userController = require('../controllers/userController');

router.get('/', authenticate, authorize('SUPER_ADMIN'), userController.getUsers);
router.get('/department/:deptCode', authenticate, userController.getUsersByDepartment);
router.get('/:id', authenticate, userController.getUser);
router.post('/', authenticate, authorize('SUPER_ADMIN'), userController.createUser);
router.put('/:id', authenticate, authorize('SUPER_ADMIN'), userController.updateUser);
router.patch('/:id/status', authenticate, authorize('SUPER_ADMIN'), userController.toggleUserStatus);

module.exports = router;
