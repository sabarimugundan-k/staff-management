const express = require('express');
const router = express.Router();
const { authenticate, optionalAuth } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const oscmController = require('../controllers/oscmController');

router.get('/dashboard', authenticate, oscmController.getDashboard);
router.get('/intake/trend', authenticate, oscmController.getIntakeTrend);
router.get('/production/monthly', authenticate, oscmController.getMonthlyProduction);
router.get('/batches', authenticate, oscmController.getBatches);
router.get('/batches/:id', authenticate, oscmController.getBatch);
router.put('/batches/:id/status', authenticate, authorize('SUPER_ADMIN', 'OSCM'), oscmController.updateBatchStatus);
router.post('/batches/:id/segregate', authenticate, authorize('SUPER_ADMIN', 'OSCM'), oscmController.segregateBatch);
router.get('/inventory', authenticate, oscmController.getInventory);
router.put('/inventory/:id', authenticate, authorize('SUPER_ADMIN', 'OSCM'), oscmController.updateInventory);
router.get('/warehouse', authenticate, oscmController.getWarehouses);
router.post('/warehouse', authenticate, authorize('SUPER_ADMIN'), oscmController.createWarehouse);
router.put('/warehouse/:id', authenticate, authorize('SUPER_ADMIN', 'OSCM'), oscmController.updateWarehouse);

module.exports = router;
