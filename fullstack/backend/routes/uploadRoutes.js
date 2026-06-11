const express = require('express');
const router = express.Router();
const { authenticate, optionalAuth } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const uploadController = require('../controllers/uploadController');

router.post('/', authenticate, uploadController.uploadFile);
router.post('/multiple', authenticate, uploadController.uploadMultiple);
router.delete('/:publicId', authenticate, authorize('SUPER_ADMIN'), uploadController.deleteFile);

module.exports = router;
