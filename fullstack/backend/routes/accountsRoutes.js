const express = require('express');
const router = express.Router();
const { authenticate, optionalAuth } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const accountsController = require('../controllers/accountsController');

router.get('/reports/summary', authenticate, accountsController.getRevenueSummary);
router.get('/reports/monthly', authenticate, accountsController.getMonthlyReport);
router.get('/payments', authenticate, accountsController.getPayments);
router.get('/payments/:id', authenticate, accountsController.getPayment);
router.post('/payments', authenticate, authorize('SUPER_ADMIN', 'ACCOUNTS'), accountsController.createPayment);
router.put('/payments/:id', authenticate, authorize('SUPER_ADMIN', 'ACCOUNTS'), accountsController.updatePayment);
router.patch('/payments/:id/approve', authenticate, authorize('SUPER_ADMIN'), accountsController.approvePayment);
router.patch('/payments/:id/reject', authenticate, authorize('SUPER_ADMIN'), accountsController.rejectPayment);
router.get('/invoices', authenticate, accountsController.getInvoices);
router.post('/invoices', authenticate, authorize('SUPER_ADMIN', 'ACCOUNTS'), accountsController.generateInvoice);
router.patch('/invoices/:id/status', authenticate, authorize('SUPER_ADMIN', 'ACCOUNTS'), accountsController.updateInvoiceStatus);

module.exports = router;
