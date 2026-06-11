const express = require('express');
const router = express.Router();
const { authenticate, optionalAuth } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const authController = require('../controllers/authController');

router.post('/register', authenticate, authorize('SUPER_ADMIN'), authController.register);
router.post('/login', authController.login);
router.post('/firebase-login', authController.firebaseLogin);
router.get('/me', authenticate, authController.getMe);
router.post('/logout', authenticate, authController.logout);
router.post('/change-password', authenticate, authController.changePassword);

module.exports = router;
