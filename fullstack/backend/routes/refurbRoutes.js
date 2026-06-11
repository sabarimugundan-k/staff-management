const express = require('express');
const router = express.Router();
const { authenticate, optionalAuth } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const refurbController = require('../controllers/refurbController');

router.get('/dashboard', authenticate, refurbController.getDashboard);
router.get('/inventory', authenticate, refurbController.getInventory);
router.get('/resales', authenticate, refurbController.getResales);
router.get('/devices', authenticate, refurbController.getDevices);
router.get('/devices/:id', authenticate, refurbController.getDevice);
router.post('/devices', authenticate, authorize('SUPER_ADMIN', 'REFURB'), refurbController.createDevice);
router.put('/devices/:id', authenticate, authorize('SUPER_ADMIN', 'REFURB'), refurbController.updateDevice);
router.patch('/devices/:id/status', authenticate, authorize('SUPER_ADMIN', 'REFURB'), refurbController.updateDeviceStatus);
router.patch('/devices/:id/reject', authenticate, authorize('SUPER_ADMIN', 'REFURB'), refurbController.rejectDevice);
router.post('/devices/:id/testing', authenticate, authorize('SUPER_ADMIN', 'REFURB'), refurbController.addTestingRecord);
router.post('/devices/:id/repair', authenticate, authorize('SUPER_ADMIN', 'REFURB'), refurbController.addRepairRecord);
router.post('/devices/:id/quality', authenticate, authorize('SUPER_ADMIN', 'REFURB'), refurbController.addQualityCheck);
router.post('/devices/:id/resale', authenticate, authorize('SUPER_ADMIN', 'REFURB'), refurbController.addResale);

module.exports = router;
