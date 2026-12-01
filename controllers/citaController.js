const Cita = require('../models/Cita');

const getCitas = async (req, res) => {
    try {
        const citas = await Cita.find().sort({ fecha: 1, hora: 1 });
        res.json(citas);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener citas' });
    }
};

const getCitasPorPropietario = async (req, res) => {
    try {
        const citas = await Cita.find({ propietario: new RegExp(req.params.propietario, 'i') }).sort({ fecha: 1, hora: 1 });
        res.json(citas);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener citas' });
    }
};

const createCita = async (req, res) => {
    try {
        const cita = new Cita(req.body);
        await cita.save();
        res.status(201).json(cita);
    } catch (error) {
        res.status(400).json({ message: 'Error al crear cita', detalle: error.message });
    }
};

const updateCita = async (req, res) => {
    try {
        const cita = await Cita.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!cita) return res.status(404).json({ message: 'Cita no encontrada' });
        res.json(cita);
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar cita' });
    }
};

const deleteCita = async (req, res) => {
    try {
        const cita = await Cita.findByIdAndDelete(req.params.id);
        if (!cita) return res.status(404).json({ message: 'Cita no encontrada' });
        res.json({ message: 'Cita eliminada' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar cita' });
    }
};

module.exports = { getCitas, getCitasPorPropietario, createCita, updateCita, deleteCita };