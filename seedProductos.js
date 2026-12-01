const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const productos = [
    { nombre: 'Consulta General', precio: 250, categoria: 'Servicios', imagen: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=500' },
    { nombre: 'Vacunación', precio: 300, categoria: 'Servicios', imagen: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500' },
    { nombre: 'Alimento Premium', precio: 180, categoria: 'Alimentos', imagen: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500' },
    { nombre: 'Juguete para Perro', precio: 120, categoria: 'Accesorios', imagen: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=500' }
];

const seedDB = async () => {
    try {
        await Product.deleteMany();
        await Product.insertMany(productos);
        console.log('¡Productos insertados correctamente!');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedDB();