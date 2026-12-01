const mongoose = require('mongoose');

const mascotaSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    especie: { type: String, required: true },
    raza: { type: String, default: '' },
    edad: { type: String, default: '' },
    propietario: { type: String, required: true },
    telefono: { type: String, default: '' },
    imagen: { type: String, default: '' }, // Aquí guardaremos la URL o Base64 de la foto
    fechaRegistro: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Mascota', mascotaSchema);