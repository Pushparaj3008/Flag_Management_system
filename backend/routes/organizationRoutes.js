const express = require('express');
const router = express.Router();
const organizationController = require('../controllers/organizationController');
const { authenticateToken, requireRole } = require('../middlewares/auth');

router.get('/public/organizations', organizationController.getPublicOrganizations);

// Super admin routes
router.get('/organizations', authenticateToken, requireRole('super_admin'), organizationController.getAllOrganizations);
router.post('/organizations', authenticateToken, requireRole('super_admin'), organizationController.createOrganization);
router.put('/organizations/:id', authenticateToken, requireRole('super_admin'), organizationController.updateOrganization);
router.delete('/organizations/:id', authenticateToken, requireRole('super_admin'), organizationController.deleteOrganization);

module.exports = router;
