const express = require('express');
const app = express();
const rutasVentas = require('./routers/ventas'); // O './routes/ventas' si le cambias el nombre


app.use(express.json());
app.use('/api/ventas', rutasVentas);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});