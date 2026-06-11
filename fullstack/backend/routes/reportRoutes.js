const express = require('express');
const router = express.Router();
const { authenticate, optionalAuth } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const reportController = require('../controllers/reportController');

router.get('/leads', authenticate, reportController.getLeadReport);
router.get('/revenue', authenticate, reportController.getRevenueReport);
router.get('/compliance', authenticate, reportController.getComplianceReport);
router.get('/inventory', authenticate, reportController.getInventoryReport);
router.get('/waste-intake', authenticate, reportController.getWasteIntakeReport);
router.get('/refurbishment', authenticate, reportController.getRefurbishmentReport);
router.get('/department-performance', authenticate, reportController.getDepartmentPerformanceReport);
router.get('/export/pdf', authenticate, reportController.exportPdf);
router.get('/export/excel', authenticate, reportController.exportExcel);

module.exports = router;
