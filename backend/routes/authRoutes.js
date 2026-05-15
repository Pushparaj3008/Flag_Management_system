const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const userController = require('../controllers/userController');

router.post('/super-admin/login', authController.superAdminLogin);
router.post('/admin/signup', authController.adminSignup);
router.post('/admin/login', authController.adminLogin);

router.post('/user/signup', userController.userSignup);
router.post('/user/login', userController.userLogin);

module.exports = router;
