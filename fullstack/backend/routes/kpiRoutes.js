const express = require('express');
const router = express.Router();
const { authenticate, optionalAuth } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const kpiController = require('../controllers/kpiController');

router.get('/dashboard', authenticate, kpiController.getKpiDashboard);
router.get('/', authenticate, kpiController.getKpis);
router.get('/user/:userId', authenticate, kpiController.getUserKpiHistory);
router.get('/department/:deptId', authenticate, kpiController.getDepartmentKpiSummary);
router.get('/:id', authenticate, kpiController.getKpi);
router.post('/calculate', authenticate, authorize('SUPER_ADMIN'), kpiController.calculateKpi);
router.post('/', authenticate, authorize('SUPER_ADMIN'), kpiController.createKpi);
router.put('/:id', authenticate, authorize('SUPER_ADMIN'), kpiController.updateKpi);

module.exports = router;
