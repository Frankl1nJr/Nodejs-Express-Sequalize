'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {

    let [fotos, fotos_metadata] = await queryInterface.sequelize.query(
      'SELECT id FROM fotos'
    );

    let [etiquetas, etiquetas_metadata] = await queryInterface.sequelize.query(
      'SELECT id FROM etiquetas'
    );

    let relaciones = [];

    // generar 15 relaciones aleatorias
    for (let i = 0; i < 15; i++) {
      
      let fotoRandom = fotos[Math.floor(Math.random() * fotos.length)].id;
      let etiquetaRandom = etiquetas[Math.floor(Math.random() * etiquetas.length)].id;

      relaciones.push({
        foto_id: fotoRandom,
        etiqueta_id: etiquetaRandom,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }

    await queryInterface.bulkInsert('fotoetiquetas', relaciones, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('fotoetiquetas', null, {});
  }
};
