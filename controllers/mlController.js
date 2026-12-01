const predecirAlimento = async (req, res) => {
    // Ahora también recibimos la 'raza' y el 'tipo' de mascota (perro/gato)
    const { peso, edad, actividad, raza, tipoMascota } = req.body;

    try {
        // 1. Calcular la ración diaria (Fórmula base)
        let factorActividad = 1.0;
        if (actividad === 'alta') factorActividad = 1.2;
        if (actividad === 'baja') factorActividad = 0.8;

        // Si es gato, comen un poco menos que los perros por kg
        const factorEspecie = tipoMascota === 'gato' ? 15 : 20;
        const racionDiaria = (peso * factorEspecie) * factorActividad;

        // 2. Determinar etapa de vida
        let etapaVida = "Adulto";
        if (edad < 1) etapaVida = "Cachorro";
        if (edad > 7) etapaVida = "Senior";

        // 3. Recomendaciones de marcas (Simulando un sistema de recomendación)
        let recomendaciones = [];
        let complementos = "Agua fresca siempre disponible.";

        if (tipoMascota === 'gato') {
            recomendaciones = edad > 7
                ? ["Royal Canin Senior (Mejor calidad)", "Hill's Science Diet (Recomendado)", "Whiskas (Opción económica)"]
                : ["Royal Canin Kitten/Adult", "Purina Pro Plan", "Cat Chow (Opción económica)"];
            complementos = "Asegúrate de darle alimento húmedo al menos 2 veces por semana para hidratación.";
        } else {
            // Si es perro, usamos la raza para sugerir
            if (raza.toLowerCase().includes('labrador') || raza.toLowerCase().includes('golden') || peso > 25) {
                recomendaciones = ["Royal Canin Maxi (Mejor opción)", "Eukanuba Large Breed", "Pedigree (Opción económica)"];
                complementos = "Por su tamaño, requiere suplementos para articulaciones.";
            } else if (raza.toLowerCase().includes('chihuahua') || raza.toLowerCase().includes('pug') || peso < 10) {
                recomendaciones = ["Royal Canin Mini", "Pro Plan Small Breed", "Dog Chow (Opción económica)"];
            } else {
                recomendaciones = ["Royal Canin Medium", "Hill's Science Diet", "Pedigree (Opción económica)"];
            }
        }

        // 4. Calcular veces al día
        let vecesAlDia = 2; // Adultos y Senior
        if (edad < 1) vecesAlDia = 3; // Cachorros comen más seguido

        // Respondemos con todos los datos
        res.json({
            exito: true,
            prediccion: Math.round(racionDiaria), // gramos por día
            etapaVida: `${etapaVida} (${tipoMascota})`,
            recomendaciones: recomendaciones,
            vecesAlDia: vecesAlDia,
            porcionPorComida: Math.round(racionDiaria / vecesAlDia),
            complementos: complementos
        });
    } catch (error) {
        res.status(500).json({ exito: false, message: 'Error en el modelo' });
    }
};


// NUEVO: Recomendación Inteligente basada en Diagnóstico y Especie
const recomendarPorDiagnostico = async (req, res) => {
    try {
        // Recibimos los datos que manda Flutter
        const { diagnostico, especie, edad, peso } = req.body;

        const texto = (diagnostico || '').toLowerCase();
        const tipo = (especie || 'perro').toLowerCase();

        let recomendacion = {
            alimentos: [],
            vitaminas: '',
            recetaCasera: ''
        };

        // --- LÓGICA DE ANÁLISIS ---

        // 1. Analizamos el diagnóstico
        if (texto.includes('dermatitis') || texto.includes('piel') || texto.includes('alergia') || texto.includes('pulgas')) {
            recomendacion = {
                alimentos: ['Alimento Premium'], // Aquí buscará en tu catálogo
                vitaminas: 'Aceite de pescado (Omega 3) para reducir la inflamación y mejorar el pelaje.',
                recetaCasera: tipo === 'gato'
                    ? 'Caldo de pollo sin sal con un poco de atún en agua (fortalece el pelaje).'
                    : 'Caldo de pollo sin sal con zanahoria y arroz integral.'
            };
        }
        else if (texto.includes('digestivo') || texto.includes('estómago') || texto.includes('vómito') || texto.includes('diarrea')) {
            recomendacion = {
                alimentos: ['Alimento Premium'],
                vitaminas: 'Probióticos para equilibrar la flora intestinal.',
                recetaCasera: tipo === 'gato'
                    ? 'Puré de calabaza cocida con pechuga de pollo desmenuzada (fácil digestión para gatos).'
                    : 'Arroz blanco cocido con pechuga de pollo hervida sin sal.'
            };
        }
        else if (texto.includes('articular') || texto.includes('hueso') || texto.includes('cadera')) {
            recomendacion = {
                alimentos: ['Alimento Premium'],
                vitaminas: 'Condroitina y Glucosamina para fortalecer las articulaciones.',
                recetaCasera: 'Gelatina sin sabor disuelta en caldo de res (ayuda al cartílago).'
            };
        }
        else if (texto.includes('obesidad') || texto.includes('peso') || texto.includes('sobrepeso')) {
            recomendacion = {
                alimentos: ['Alimento Premium'],
                vitaminas: 'L-Carnitina para ayudar a metabolizar las grasas.',
                recetaCasera: tipo === 'gato'
                    ? 'Ejotes cocidos picados finamente mezclados con su comida habitual.'
                    : 'Ejotes (judías verdes) cocidos mezclados con su croqueta habitual.'
            };
        }
        // --- NUEVAS ESPECIES (Conejos, Aves, etc.) ---
        else if (tipo === 'conejo' || tipo === 'hamster') {
            recomendacion = {
                alimentos: ['Alimento Premium'], // Si tienes productos para conejos en tu catálogo
                vitaminas: 'Vitamina C en gotas (los conejos no la producen naturalmente).',
                recetaCasera: 'Heno fresco de alfalfa y trocitos de zanahoria y manzana (sin semillas).'
            };
        }
        else if (tipo === 'ave' || tipo === 'pajaro') {
            recomendacion = {
                alimentos: ['Alimento Premium'],
                vitaminas: 'Calcio en polvo para fortalecer el cascarón y los huesos.',
                recetaCasera: 'Huevo cocido bien picado y frutas frescas picadas (sin aguacate).'
            };
        }
        // --- POR DEFECTO (Si el diagnóstico no coincide con nada) ---
        else {
            recomendacion = {
                alimentos: ['Consulta General'],
                vitaminas: 'Multivitamínico general para mantener su salud.',
                recetaCasera: 'Huevo cocido revuelto con su alimento habitual (aporta proteína extra).'
            };
        }

        // 2. Buscamos los productos sugeridos en la base de datos
        const Product = require('../models/Product');
        let productosSugeridos = [];

        if (recomendacion.alimentos.length > 0) {
            productosSugeridos = await Product.find({
                nombre: { $in: recomendacion.alimentos }
            });
        }

        // 3. Devolvemos la respuesta
        res.json({
            exito: true,
            diagnostico: diagnostico,
            especie: tipo,
            productosSugeridos: productosSugeridos,
            vitaminas: recomendacion.vitaminas,
            recetaCasera: recomendacion.recetaCasera
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ exito: false, message: 'Error en el análisis' });
    }
};

// Actualizamos la exportación
module.exports = { predecirAlimento, recomendarPorDiagnostico }; 

