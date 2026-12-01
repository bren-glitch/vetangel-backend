// seedAdmin.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const createAdmin = async () => {
    try {
        const adminExists = await User.findOne({ email: 'admin@vetangel.com' });
        if (adminExists) {
            console.log('El administrador ya existe');
            process.exit();
        }

        const admin = await User.create({
            nombre: 'Administrador VetAngel',
            email: 'admin@vetangel.com',
            password: 'admin123', // Se encriptará automáticamente
            rol: 'admin' // Se asigna directamente en el script
        });

        console.log('Administrador creado exitosamente:', admin.email);
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

createAdmin();