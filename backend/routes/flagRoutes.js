const express = require('express');
const router = express.Router();
const flagController = require('../controllers/flagController');
const { authenticateToken, requireRole } = require('../middlewares/auth');

router.post('/flags/check', authenticateToken, requireRole('user'), flagController.checkFlag);

// Admin routes
router.get('/flags', authenticateToken, requireRole('admin'), flagController.getFlags);
router.post('/flags', authenticateToken, requireRole('admin'), flagController.createFlag);
router.put('/flags/:id', authenticateToken, requireRole('admin'), flagController.updateFlag);
router.delete('/flags/:id', authenticateToken, requireRole('admin'), flagController.deleteFlag);

module.exports = router;
