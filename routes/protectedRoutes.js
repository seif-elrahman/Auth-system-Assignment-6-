const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const { roleMiddleware } = require('../middlewares/roleMiddleware');
const { dashboard, admin } = require('../controllers/protectedController');


router.get('/dashboard', authMiddleware, dashboard);
router.get('/admin', authMiddleware, roleMiddleware(['admin']), admin);

module.exports = router;
