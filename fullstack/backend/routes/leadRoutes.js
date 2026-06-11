const express = require('express');
const router = express.Router();
const { authenticate, optionalAuth } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const leadController = require('../controllers/leadController');

router.get('/stats/dashboard', authenticate, leadController.getLeadStats);
router.get('/', authenticate, leadController.getLeads);
router.get('/:id', authenticate, leadController.getLead);
router.post('/', authenticate, authorize('SUPER_ADMIN', 'BD'), leadController.createLead);
router.put('/:id', authenticate, authorize('SUPER_ADMIN', 'BD'), leadController.updateLead);
router.patch('/:id/status', authenticate, authorize('SUPER_ADMIN', 'BD'), leadController.updateLeadStatus);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN'), leadController.deleteLead);

module.exports = router;
