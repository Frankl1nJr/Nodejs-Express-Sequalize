'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class fotoetiqueta extends Model {
    static associate(models) {
      // aquí luego irán las asociaciones
    }
  }
  fotoetiqueta.init({
    foto_id: DataTypes.INTEGER,
    etiqueta_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'fotoetiqueta',
    tableName: 'fotoetiquetas',   
    timestamps: false
  });
  return fotoetiqueta;
};
