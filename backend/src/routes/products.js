const express = require('express');
const { getProducts, createProduct } = require('../controllers/products');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(getProducts)
  .post(protect, authorize('admin'), createProduct);

module.exports = router;
