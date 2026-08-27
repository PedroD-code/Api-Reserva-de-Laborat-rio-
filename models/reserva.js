'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Reserva extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Reserva.init({
    nome: DataTypes.STRING,
    data: DataTypes.DATE,
    horario_ent: DataTypes.TIME,
    horario_saida: DataTypes.TIME,
    lab_num: DataTypes.INTEGER,
    motivo: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Reserva',
  });
  return Reserva;
};