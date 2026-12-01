const mongoose = require('mongoose');

const consultaSchema = new mongoose.Schema({
    // Datos de la mascota
    mascota: { type: String, required: true },
    especie: { type: String, default: '' },
    raza: { type: String, default: '' },
    edad: { type: String, default: '' },
    peso: { type: String, default: '' },
    // Datos del propietario
    propietario: { type: String, default: '' },
    telefono: { type: String, default: '' },
    // Datos clínicos
    fecha: { type: String, required: true },
    motivo: { type: String, default: '' },
    diagnostico: { type: String, required: true }, // Dx
    tratamiento: { type: String, default: '' },    // Tx
    temperatura: { type: String, default: '' },
    frecuenciaCardiaca: { type: String, default: '' },
});

module.exports = mongoose.model('Consulta', consultaSchema);