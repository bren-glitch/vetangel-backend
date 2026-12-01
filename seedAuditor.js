const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const createAuditor = async () => {
    try {
        const exists = await User.findOne({ email: 'auditor@vetangel.com' });
        if (exists) { console.log('El auditor ya existe'); process.exit(); }
        await User.create({ nombre: 'Auditor General', email: 'auditor@vetangel.com', password: 'auditor123', rol: 'auditor' });
        console.log('¡Auditor creado exitosamente!');
        process.exit();
    } catch (error) { console.error(error); process.exit(1); }
};
createAuditor();