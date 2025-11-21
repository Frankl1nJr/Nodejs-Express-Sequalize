'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class foto extends Model {
    static associate(models) {
      models.foto.belongsToMany(models.etiqueta, { 
        through: 'fotoetiquetas',
        foreignKey: 'foto_id'
      });
    }
  }

  foto.init({
    titulo: DataTypes.STRING,
    descripcion: DataTypes.STRING,
    calificacion: DataTypes.FLOAT,
    ruta: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'foto',
    tableName: 'fotos'
  });

  return foto;
};
