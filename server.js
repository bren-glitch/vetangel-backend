const dns = require('node:dns');
// Forzamos a Node.js a usar DNS de Google y Cloudflare para evitar el error ECONNREFUSED
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const mlRoutes = require('./routes/mlRoutes');
const cartRoutes = require('./routes/cartRoutes');
const consultaRoutes = require('./routes/consultaRoutes');
const mascotaRoutes = require('./routes/mascotaRoutes');
const citaRoutes = require('./routes/citaRoutes');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/ml', mlRoutes);
app.use('/api/carts', cartRoutes);
app.use('/api/consultas', consultaRoutes);
app.use('/api/mascotas', mascotaRoutes);
app.use('/api/citas', citaRoutes);

app.get('/', (req, res) => {
    res.send('API de VetAngel funcionando');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));