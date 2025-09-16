'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.changeColumn('NguoiDung', 'QuyenHan', {
      type: Sequelize.ENUM('Admin', 'Nhân viên', 'Khách hàng'),
      allowNull: false,
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.changeColumn('NguoiDung', 'QuyenHan', {
      type: DataTypes.STRING,
      allowNull: false,
    });
  }
};
