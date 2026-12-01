const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Login
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                nombre: user.nombre,
                email: user.email,
                rol: user.rol,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Usuario o contraseña inválidos' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error en el servidor' });
    }
};

// Registro
const registerUser = async (req, res) => {
    const { nombre, email, password } = req.body;
    try {
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: 'El correo ya está registrado' });

        // Por seguridad, el rol siempre será 'cliente' por defecto
        const user = await User.create({ nombre, email, password, rol: 'cliente' });
        res.status(201).json({ message: 'Usuario creado correctamente', _id: user._id });
    } catch (error) {
        res.status(500).json({ message: 'Error al crear usuario' });
    }
};

// Obtener todos los usuarios (Para el Auditor)
const getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password'); // Excluye la contraseña
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener usuarios' });
    }
};

// Obtener estadísticas de usuarios para el gráfico (Admin)
const getEstadisticas = async (req, res) => {
    try {
        const totalClientes = await User.countDocuments({ rol: 'cliente' });
        const totalAuditores = await User.countDocuments({ rol: 'auditor' });
        const totalAdmins = await User.countDocuments({ rol: 'admin' });

        // Contamos los productos (requiere importar Product)
        const Product = require('../models/Product');
        const totalProductos = await Product.countDocuments();

        res.json({
            clientes: totalClientes,
            auditores: totalAuditores,
            admins: totalAdmins,
            productos: totalProductos
        });
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener estadísticas' });
    }
};

// Actualizar un propietario (Solo Admin)
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        // Excluimos la contraseña para que no se sobreescriba por accidente en esta ruta
        const { password, ...datosActualizados } = req.body;

        const user = await User.findByIdAndUpdate(id, datosActualizados, { new: true }).select('-password');
        if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar propietario', detalle: error.message });
    }
};

// Eliminar un propietario (Solo Admin)
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndDelete(id);
        if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

        res.json({ message: 'Propietario eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar propietario', detalle: error.message });
    }
};

// Actualizamos la exportación
module.exports = { loginUser, registerUser, getUsers, getEstadisticas, updateUser, deleteUser };
