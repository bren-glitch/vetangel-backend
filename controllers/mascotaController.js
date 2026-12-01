const Mascota = require('../models/Mascota');

const getMascotas = async (req, res) => {
    try {
        const mascotas = await Mascota.find().sort({ fechaRegistro: -1 });
        res.json(mascotas);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener mascotas' });
    }
};

const createMascota = async (req, res) => {
    try {
        const mascota = new Mascota(req.body);
        await mascota.save();
        res.status(201).json(mascota);
    } catch (error) {
        res.status(400).json({ message: 'Error al crear mascota' });
    }
};

// NUEVO: Editar (Blindado para aceptar cualquier ID)
const updateMascota = async (req, res) => {
    try {
        // Limpiamos el ID por si viene con espacios
        const idLimpio = req.params.id.trim();

        const mascota = await Mascota.findByIdAndUpdate(
            idLimpio,
            req.body,
            { new: true, runValidators: true }
        );

        if (!mascota) {
            return res.status(404).json({ message: 'Mascota no encontrada' });
        }

        res.json(mascota);
    } catch (error) {
        // Mostramos el error real en la consola de Node y en la respuesta
        console.error('Error al actualizar mascota:', error.message);
        res.status(500).json({
            message: 'Error al actualizar mascota',
            detalle: error.message
        });
    }
};

// NUEVO: Eliminar
const deleteMascota = async (req, res) => {
    try {
        const idLimpio = req.params.id.trim();
        const mascota = await Mascota.findByIdAndDelete(idLimpio);
        if (!mascota) return res.status(404).json({ message: 'Mascota no encontrada' });
        res.json({ message: 'Mascota eliminada' });
    } catch (error) {
        console.error('Error al eliminar mascota:', error.message);
        res.status(500).json({ message: 'Error al eliminar mascota', detalle: error.message });
    }
};

module.exports = { getMascotas, createMascota, updateMascota, deleteMascota };