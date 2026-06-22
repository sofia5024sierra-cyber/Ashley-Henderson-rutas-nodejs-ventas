const express = require('express');
const router = express.Router();
const { getVentas, createVenta } = require('../controllers/ventas');

router.get('/', getVentas);   
router.post('/', createVenta); 

module.exports = router;