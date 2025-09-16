'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Phong extends Model {
    static associate(models) {
      Phong.belongsTo(models.ChiNhanh  , {
        foreignKey: "MaChiNhanh",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
       
    }
  }
  Phong.init(
    {
      MaPhong: {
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
      TenPhong: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      MaChiNhanh: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "ChiNhanh",
          key: "MaChiNhanh",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      TrangThai : {
        type: DataTypes.STRING,
        allowNull: true,
      }
     
    },
    {
      sequelize,
      modelName: "Phong",
      tableName: "Phong",
      timestamps: false,
      freezeTableName: true,
    }
  );
  return Phong;
};
