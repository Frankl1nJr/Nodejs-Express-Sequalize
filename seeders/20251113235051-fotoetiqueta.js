'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    let [fotos] = await queryInterface.sequelize.query(
      'SELECT id FROM fotos'
    );

    let [etiquetas] = await queryInterface.sequelize.query(
      'SELECT id FROM etiquetas'
    );

    let relaciones = [];

    for (let foto of fotos) {

      let cuantas = Math.floor(Math.random() * 3) + 1;

      let usadas = new Set();

      for (let i = 0; i < cuantas; i++) {
        let etiquetaId;

        do {
          etiquetaId = etiquetas[Math.floor(Math.random() * etiquetas.length)].id;
        } while (usadas.has(etiquetaId));

        usadas.add(etiquetaId);

        relaciones.push({
          foto_id: foto.id,
          etiqueta_id: etiquetaId,
          createdAt: new Date(),
          updatedAt: new Date()
        });
      }
    }

    await queryInterface.bulkInsert('fotoetiquetas', relaciones, {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('fotoetiquetas', null, {});
  }
};
