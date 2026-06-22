const db = require('../config/db');

// 1. Obtener todas las ventas (GET)
const getVentas = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM ventas');
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener las ventas", error: error.message });
    }
};

// 2. Crear una nueva venta (POST)
const createVenta = async (req, res) => {
    const { cliente, total, fecha } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO ventas (cliente, total, fecha) VALUES (?, ?, ?)', 
            [cliente, total, fecha]
        );
        res.status(201).json({ message: "Venta registrada con éxito", id: result.insertId });
    } catch (error) {
        res.status(500).json({ message: "Error al registrar la venta", error: error.message });
    }
};

module.exports = { getVentas, createVenta };