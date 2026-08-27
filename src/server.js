const express = require('express');
const routes = requiere('./scr/Routes/routes');
const sequelize = require('./scr/config/database');

const app = express()

app.use(express.json())
app.use(cors())
app.use(routes)

sequelize.sync()

const PORT = 3000

app.listen(PORT, (req,res) => {
    console.log(`Servidor rodando na porta: ${PORT}`)
})