const express = require('express');
const router = express.Router();
const { getConsultas, createConsulta, getRecetasPorPropietario, getUltimaConsultaPorMascota } = require('../controllers/consultaController');

router.get('/', getConsultas);
router.post('/', createConsulta);
router.get('/mis-recetas/:propietario', getRecetasPorPropietario);
router.get('/ultima-consulta/:mascota', getUltimaConsultaPorMascota); // <-- NUEVA RUTA

module.exports = router;