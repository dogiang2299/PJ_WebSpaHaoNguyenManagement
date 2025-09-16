'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('BacLuongSpas', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      MaBacLuong: {
        type: DataTypes.STRING
      },
      TenBacLuong: {
        type: DataTypes.STRING
      },
      MucLuongMax: {
        type: Sequelize.DECIMAL
      },
      ChucVuQuyenHan: {
        type: DataTypes.STRING
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('BacLuongSpas');
  }
};