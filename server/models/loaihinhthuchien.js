'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class LoaiHinhThucHien extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  LoaiHinhThucHien.init({
    MaLoaiHinhThucHien: {
      type: DataTypes.STRING(6),
        allowNull: false,
        primaryKey: true,
        defaultValue: () => {
          return Array(6)
            .fill()
            .map(() =>
              String.fromCharCode(65 + Math.floor(Math.random() * 26))
            )
            .join("");
        },
    },
    TenLoaiHinhThucHien: {
      type: DataTypes.STRING,
      allowNull:true
    }
  }, {
    sequelize,
    modelName: 'LoaiHinhThucHien',
    tableName: 'LoaiHinhThucHien',
    timestamps: false,
    freezeTableName: true
  });
  return LoaiHinhThucHien;
};