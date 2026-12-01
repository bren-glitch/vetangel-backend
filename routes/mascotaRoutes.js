const express = require('express');
const router = express.Router();
const { getMascotas, createMascota, updateMascota, deleteMascota } = require('../controllers/mascotaController');

router.get('/', getMascotas);
router.post('/', createMascota);
router.put('/:id', updateMascota);    // <-- NUEVO
router.delete('/:id', deleteMascota); // <-- NUEVO

module.exports = router;