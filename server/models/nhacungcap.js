'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class NhaCungCap extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  NhaCungCap.init({
    MaNhaCungCap: {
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
    TenNhaCungCap: {
      type: DataTypes.STRING,
      allowNull:true
    },
    SDT: {
      type: DataTypes.STRING,
      allowNull:true
    },
    Email: {
      type: DataTypes.STRING,
      allowNull:true
    },
    DiaChi: {
      type: DataTypes.STRING,
      allowNull:true
    },
    KhuVuc: {
      type: DataTypes.STRING,
      allowNull:true
    },
    PhuongXa: {
      type: DataTypes.STRING,
      allowNull:true
    },
    MaSoThue: {
      type: DataTypes.STRING,
      allowNull:true
    },
    GhiChu: {
      type: DataTypes.STRING,
      allowNull:true
    }
  }, {
    sequelize,
    modelName: 'NhaCungCap',
    tableName: 'NhaCungCap',
    timestamps: false,
    freezeTableName: true
  });
  return NhaCungCap;
};