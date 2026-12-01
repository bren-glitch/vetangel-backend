const express = require('express');
const router = express.Router();
const { predecirAlimento, recomendarPorDiagnostico } = require('../controllers/mlController');

router.post('/predecir-alimento', predecirAlimento);
router.post('/recomendar-diagnostico', recomendarPorDiagnostico);

module.exports = router;