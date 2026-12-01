const express = require('express');
const router = express.Router();
const { getCitas, getCitasPorPropietario, createCita, updateCita, deleteCita } = require('../controllers/citaController');

router.get('/', getCitas);
router.get('/propietario/:propietario', getCitasPorPropietario);
router.post('/', createCita);
router.put('/:id', updateCita);
router.delete('/:id', deleteCita);

module.exports = router;