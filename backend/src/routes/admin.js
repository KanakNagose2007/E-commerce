const express = require('express');
const { getAnalytics, getAllOrders } = require('../controllers/admin');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('admin'));

router.get('/analytics', getAnalytics);
router.get('/orders', getAllOrders);

module.exports = router;
