const express = require('express');
const { addOrderItems, getMyOrders, createRazorpayOrder } = require('../controllers/orders');

const router = express.Router();

const { protect } = require('../middleware/auth');

router.route('/').post(protect, addOrderItems);
router.route('/myorders').get(protect, getMyOrders);
router.route('/razorpay').post(protect, createRazorpayOrder);

module.exports = router;
