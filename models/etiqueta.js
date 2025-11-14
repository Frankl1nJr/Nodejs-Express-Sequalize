'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class etiqueta extends Model {
    static associate(models) {
      // asociaciones después
    }
  }
  etiqueta.init({
    texto: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'etiqueta',
    tableName: 'etiquetas',    
    timestamps: false
  });
  return etiqueta;
};
