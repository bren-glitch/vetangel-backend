const express = require('express');
const router = express.Router();
const { loginUser, registerUser, getUsers, getEstadisticas, updateUser,
    deleteUser } = require('../controllers/authController');

router.post('/login', loginUser);
router.post('/register', registerUser);
router.get('/users', getUsers);
router.get('/stats', getEstadisticas); // <-- Ruta nueva para la gráfica
router.put('/users/:id', updateUser);    // <-- NUEVA RUTA
router.delete('/users/:id', deleteUser); // <-- NUEVA RUTA


module.exports = router;