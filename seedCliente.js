const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const createCliente = async () => {
    try {
        const clienteExists = await User.findOne({ email: 'cliente@vetangel.com' });
        if (clienteExists) {
            console.log('El cliente ya existe');
            process.exit();
        }

        await User.create({
            nombre: 'Brenda Rivera',
            email: 'cliente@vetangel.com',
            password: 'cliente123', // Se encripta automáticamente
            rol: 'cliente'
        });

        console.log('¡Cliente creado exitosamente!: cliente@vetangel.com');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

createCliente();