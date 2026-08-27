const {Sequelize} = require('sequelize')

require("dotenv").config()

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSOWORD,
    {
        host:process.env.DB_HOST,
        dialect:"mysql",
        logging: false
    }
);

try{
    sequelize.authenticate();
    console.log("Conectado ao banco!");
}catch (error){
    console.error("Erro ao conectar: ",error);
}

module.exports = sequelize