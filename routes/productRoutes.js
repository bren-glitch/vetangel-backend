const express = require('express');
const router = express.Router();
const { getProducts, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');

router.get('/', getProducts);
router.post('/', createProduct);
router.put('/:id', updateProduct);    // <-- Para editar
router.delete('/:id', deleteProduct); // <-- Para eliminar

module.exports = router;