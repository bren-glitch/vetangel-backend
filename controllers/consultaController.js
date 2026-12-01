const Consulta = require('../models/Consulta');

const getConsultas = async (req, res) => {
    try {
        const consultas = await Consulta.find();
        res.json(consultas);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener consultas' });
    }
};

const createConsulta = async (req, res) => {
    try {
        const consulta = new Consulta(req.body);
        await consulta.save();
        res.status(201).json(consulta);
    } catch (error) {
        res.status(400).json({ message: 'Error al crear consulta' });
    }
};

const getRecetasPorPropietario = async (req, res) => {
    try {
        const { propietario } = req.params;
        const recetas = await Consulta.find({ propietario: new RegExp(propietario, 'i') });
        res.json(recetas);
    } catch (error) {
        res.status(500).json({ message: 'Error al buscar recetas' });
    }
};

// ESTA ES LA FUNCIÓN QUE FALTABA
const getUltimaConsultaPorMascota = async (req, res) => {
    try {
        const { mascota } = req.params;
        // Buscamos las consultas de esa mascota, ordenadas por fecha descendente para tomar la más reciente
        const consulta = await Consulta.findOne({ mascota: new RegExp(`^${mascota}$`, 'i') }).sort({ fecha: -1 });

        if (!consulta) return res.status(404).json({ message: 'No hay consultas para esta mascota' });
        res.json(consulta);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener la consulta' });
    }
};

// EXPORTAMOS TODAS LAS FUNCIONES
module.exports = { getConsultas, createConsulta, getRecetasPorPropietario, getUltimaConsultaPorMascota };