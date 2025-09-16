'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ChiNhanh extends Model {
    static associate(models) {
      // define association here
    }
  }
  ChiNhanh.init({
    MaChiNhanh: {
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
    TenChiNhanh: {
      type: DataTypes.STRING,
      allowNull:false
    },
    SDT: {
      type: DataTypes.STRING,
      allowNull:false
    },
    Email: {
      type: DataTypes.STRING,
      allowNull:true,
      validate:{
        isEmail:true
      }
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
    MuiGio: {
      type: DataTypes.STRING,
      allowNull:true
    },
    NgayLamViec: {
      type: DataTypes.STRING,
      allowNull:true
    }
  }, {
    sequelize,
    modelName: 'ChiNhanh',
    tableName: 'ChiNhanh',
    timestamps: false,
    freezeTableName: true
  });
  return ChiNhanh;
};