const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const reserva = sequelize.define("Reserva",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    nome:{
        type:DataTypes.STRING,
        allowNull:false
    },
    data:{
        type:DataTypes.DATE,
        allowNull:false
    },
    horario_ent:{
     type:DataTypes.TIME,
     allowNull:false
    },
    horario_saida:{
        type:DataTypes.TIME,
        allowNull:false
    },
    lab_num:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    motivo:{
        type:DataTypes.STRING,
        allowNull:false
    }  
})

module.exports = reserva;