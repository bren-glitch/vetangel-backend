const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    usuario: { type: String, required: true },
    fecha: { type: Date, default: Date.now },
    total: { type: Number, required: true },
    productos: { type: Array, required: true }
});

module.exports = mongoose.model('Cart', cartSchema);