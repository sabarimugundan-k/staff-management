const express = require('express');
const router = express.Router();
const { authenticate, optionalAuth } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const complianceController = require('../controllers/complianceController');

router.get('/dashboard', authenticate, complianceController.getDashboard);
router.get('/tasks', authenticate, complianceController.getTasks);
router.get('/tasks/:id', authenticate, complianceController.getTask);
router.post('/tasks', authenticate, authorize('SUPER_ADMIN'), complianceController.createTask);
router.put('/tasks/:id', authenticate, authorize('SUPER_ADMIN', 'COMPLIANCE'), complianceController.updateTask);
router.patch('/tasks/:id/status', authenticate, authorize('SUPER_ADMIN', 'COMPLIANCE'), complianceController.updateTaskStatus);
router.post('/tasks/:id/evidence', authenticate, authorize('SUPER_ADMIN', 'COMPLIANCE'), complianceController.uploadEvidence);

module.exports = router;
