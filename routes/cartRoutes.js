const express = require('express');
const router = express.Router();
const { createCart, getCarts } = require('../controllers/cartController');

router.post('/', createCart);
router.get('/', getCarts);

module.exports = router;