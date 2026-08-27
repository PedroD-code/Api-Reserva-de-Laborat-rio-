const express = require('express');
const routes = require('./src/Routes/routes');
const sequelize = require('./src/config/database');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());
app.use(routes);

sequelize.sync();

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta: ${PORT}`);
});