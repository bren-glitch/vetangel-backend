const mongoose = require('mongoose');

const citaSchema = new mongoose.Schema({
    mascotaId: { type: String, required: true },
    mascota: { type: String, required: true },
    propietario: { type: String, required: true },
    fecha: { type: String, required: true }, // Formato YYYY-MM-DD
    hora: { type: String, required: true },  // Formato HH:MM
    motivo: { type: String, required: true },
    estado: {
        type: String,
        enum: ['Pendiente', 'Confirmada', 'Atendida', 'Cancelada'],
        default: 'Pendiente'
    }
});

module.exports = mongoose.model('Cita', citaSchema);