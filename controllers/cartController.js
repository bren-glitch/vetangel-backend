const Cart = require('../models/Cart');

const createCart = async (req, res) => {
    try {
        const cart = new Cart(req.body);
        await cart.save();
        res.status(201).json(cart);
    } catch (error) {
        res.status(400).json({ message: 'Error al guardar el carrito' });
    }
};

const getCarts = async (req, res) => {
    try {
        const carts = await Cart.find().sort({ fecha: -1 });
        res.json(carts);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener carritos' });
    }
};

module.exports = { createCart, getCarts };